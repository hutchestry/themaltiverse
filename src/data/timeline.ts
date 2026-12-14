interface TimelineEvent {
  date: string;
  text: string;
  link?: { label: string; href: string };
}

export const timeline: { era: string; years: string; events: TimelineEvent[] }[] = [
  {
    era: 'Prehistory and Early History',
    years: 'to 600 BCE',
    events: [
      {
        date: '4000–3500 BCE',
        text: 'Ceramic vessels from Godin Tepe, in modern-day Iran, hold some of the earliest evidence of beer. Some think brewing in the region goes back as far as 10,000 BCE.',
        link: {
          label: 'World History Encyclopedia',
          href: 'https://www.worldhistory.org/article/223/beer-in-the-ancient-world/',
        },
      },
      {
        date: 'About 3150 BCE',
        text: 'Egyptians brew on a large scale in the era of King Narmer. Archaeologists found the vessels set out in rows, which suggests the site was built for making beer.',
        link: {
          label: 'Al Jazeera',
          href: 'https://www.aljazeera.com/news/2021/2/14/egypt-unearths-worlds-oldest-mass-production-brewery',
        },
      },
      {
        date: '1800 BCE',
        text: 'The Sumerian Hymn to Ninkasi praises the goddess of beer and describes how to make it, using cakes of barley bread.',
      },
      {
        date: '800 BCE',
        text: 'Germans are brewing beer, which they call “ol”, for ale. Jugs with traces of it were later found in a tomb at Kasendorf in northern Bavaria, near Kulmbach.',
      },
    ],
  },
  {
    era: 'Classical Era',
    years: '600 BCE to 476 CE',
    events: [
      {
        date: '320 BCE',
        text: 'The Maurya dynasty comes to control most of the Indian subcontinent. A later treatise on politics and economics describes how beer was made, drunk and taxed there.',
      },
      {
        date: '179 CE',
        text: 'Romans brew on a significant scale at a military camp on the Danube, soon after it was built under Marcus Aurelius.',
      },
    ],
  },
  {
    era: 'Middle Ages',
    years: '476 to 1450',
    events: [
      {
        date: '700s',
        text: 'Benedictine monks in Bavaria make the first documented use of hops in brewing. Until then, beer was flavored and preserved with gruit, a mix of herbs such as heather and mugwort.',
        link: {
          label: 'Smithsonian Magazine',
          href: 'https://www.smithsonianmag.com/science-nature/science-and-history-hops-180960846/',
        },
      },
      {
        date: '1040',
        text: 'Brewing begins on Weihenstephan Hill in Freising. Weihenstephan still brews there and calls itself the world’s oldest brewery.',
        link: { label: 'Weihenstephan', href: 'https://www.weihenstephaner.de/en/' },
      },
      {
        date: '1200s',
        text: 'Brewers in Bremen work out how many hops keep beer from spoiling for six months. That makes it practical to ship beer across Europe.',
      },
    ],
  },
  {
    era: 'Early Modern Era',
    years: '1450 to 1750',
    events: [
      {
        date: '1516',
        text: 'Bavaria adopts the Reinheitsgebot, which allows only barley, hops and water in beer. It doesn’t mention yeast.',
      },
      {
        date: '1600s',
        text: 'Dutch tradesman Antonie van Leeuwenhoek sees yeast for the first time through lenses he made himself. He takes the tiny globules for starch from the grain.',
      },
      {
        date: '1740s',
        text: 'London brewer Michael Combrune promotes the thermometer in British brewing. His 1758 Essay on Brewing is the first known text to recommend it.',
        link: {
          label: 'Beer Studies',
          href: 'https://beer-studies.com/en/world-history/Brewery-scientific-age/Thermometer-malting-brewing',
        },
      },
    ],
  },
  {
    era: 'Modern Era',
    years: '1750 to today',
    events: [
      {
        date: '1857',
        text: 'Louis Pasteur shows that living yeast turns glucose into alcohol. He also separates alcoholic fermentation, caused by yeast, from lactic acid fermentation, caused by bacteria.',
        link: {
          label: 'Nature Education',
          href: 'https://www.nature.com/scitable/topicpage/yeast-fermentation-and-the-making-of-beer-14372813/',
        },
      },
      {
        date: '1870s–1910',
        text: 'American brewers use rice and corn to make clean, clear lagers for drinking cold. Lobbyists push for an “American Reinheitsgebot” to restrict them, but it never passes.',
      },
      {
        date: '1978',
        text: 'President Jimmy Carter signs the law that makes homebrewing legal without federal tax, on October 14. Many of those hobbyists go on to help build the craft beer industry.',
        link: {
          label: 'KegWorks',
          href: 'https://content.kegworks.com/blog/how-jimmy-carter-sparked-the-craft-beer-revolution',
        },
      },
    ],
  },
];
