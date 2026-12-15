import { EmailMessage } from 'cloudflare:email';

interface Env {
  ASSETS: Fetcher;
  EMAIL: SendEmail;
  CONTACT_FROM: string;
  CONTACT_TO: string;
  TURNSTILE_SECRET: string;
}

const LIMITS = { name: 100, email: 254, message: 5000 };

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') {
      if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;

async function handleContact(request: Request, env: Env): Promise<Response> {
  // The page's script asks for JSON. Without JavaScript, the browser gets sent back to the page.
  const wantsJson = request.headers.get('Accept')?.includes('application/json') ?? false;
  const reply = (status: number, error?: string) =>
    wantsJson
      ? Response.json(error ? { ok: false, error } : { ok: true }, { status })
      : Response.redirect(new URL(`/contact/?status=${error ? 'error' : 'sent'}`, request.url).href, 303);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return reply(400, 'The form could not be read. Please try again.');
  }
  const field = (key: string) => String(form.get(key) ?? '').trim();
  // Line breaks have no place in a name, and would make a messy subject line.
  const name = field('name').replace(/\s+/g, ' ');
  const email = field('email');
  const message = field('message');

  // A hidden field that people never see. Bots that fill it in get a quiet "success".
  if (field('website')) return reply(200);

  if (!name || !email || !message) return reply(400, 'Please fill in your name, email and message.');
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return reply(400, 'Something you entered is too long.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(400, 'Please check your email address.');

  if (!(await passesTurnstile(field('cf-turnstile-response'), request, env))) {
    return reply(403, 'The spam check failed. Please try again.');
  }

  try {
    await env.EMAIL.send(
      new EmailMessage(env.CONTACT_FROM, env.CONTACT_TO, buildEmail({ name, email, message, env })),
    );
  } catch (error) {
    console.error('Contact form email failed', error);
    return reply(502, 'Your message could not be sent. Please try again later.');
  }
  return reply(200);
}

async function passesTurnstile(token: string, request: Request, env: Env): Promise<boolean> {
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) body.append('remoteip', ip);
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const outcome = await result.json<{ success: boolean }>();
  return outcome.success;
}

/** A plain-text email, with the visitor's address as Reply-To so replying goes straight to them. */
function buildEmail({ name, email, message, env }: { name: string; email: string; message: string; env: Env }) {
  const base64 = (text: string) => {
    let binary = '';
    for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
    return btoa(binary);
  };
  // Header values are encoded, so line breaks in a visitor's name can't add headers.
  const subject = `=?UTF-8?B?${base64(`Maltiverse contact form: ${name}`)}?=`;
  const body = `From: ${name} <${email}>\n\n${message}\n`;
  return [
    `From: The Maltiverse <${env.CONTACT_FROM}>`,
    `To: ${env.CONTACT_TO}`,
    `Reply-To: ${email}`,
    `Subject: ${subject}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@themaltiverse.com>`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'Content-Transfer-Encoding: base64',
    '',
    (base64(body).match(/.{1,76}/g) ?? []).join('\r\n'),
  ].join('\r\n');
}
