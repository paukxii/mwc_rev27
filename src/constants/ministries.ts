export interface Ministry {
  id: number;
  slug: string;
  name: string;
  image: string;
  alt: string;
  shout?: string;
  note?: string[];
  verse?: string;
  verseRef?: string;
  goals?: string[];
  meeting?: string;
  button: { label: string; href: string };
}

export const MINISTRIES_MOTTO =
  "Proclaiming the Gospel, Equipping the Saints, Raising up the Leaders, Planting the living Churches.";

export const MINISTRIES: Ministry[] = [
  {
    "id": 1,
    "slug": "isom-tulsa",
    "name": "ISOM Tulsa",
    "image": "/imgs/ministries/isom-tulsa.jpg",
    "alt": "ISOM Tulsa Bible school",
    "verse": "“Work hard so you can present yourself to God and receive his approval. Be a good worker, one who does not need to be ashamed and who correctly explains the word of Truth.”",
    "verseRef": "2 Timothy 2:15",
    "button": {
      "label": "Learn More",
      "href": "/ministries/isom-tulsa"
    }
  },
  {
    "id": 2,
    "slug": "evangelism",
    "name": "Evangelism",
    "image": "/imgs/ministries/evangelism.jpg",
    "alt": "Evangelism ministry",
    "verse": "“…go and make disciples…”",
    "verseRef": "Matthew 28:19",
    "button": {
      "label": "Learn More",
      "href": "/ministries/evangelism"
    }
  },
  {
    "id": 3,
    "slug": "children-ministry",
    "name": "Children Ministry",
    "image": "/imgs/ministries/children-ministry.jpg",
    "alt": "Children Ministry at MWC",
    "verse": "“But Jesus called them to him, saying, ‘Let the children come to me, and do not hinder them, for to such belongs the kingdom of God.’”",
    "verseRef": "Luke 18:16",
    "button": {
      "label": "Learn More",
      "href": "/ministries/children-ministry"
    }
  },
  {
    "id": 4,
    "slug": "utalk-youth",
    "name": "uTalk / Youth",
    "image": "/imgs/ministries/utalk-youth.jpg",
    "alt": "uTalk youth gathering",
    "note": [
      "We are committed to help young people find the turning point of their life and deepen their relationship with God."
    ],
    "goals": [
      "Imagine what is impossible",
      "Speak what is invisible",
      "Go after it"
    ],
    "meeting": "Fridays, 7:00–9:00 PM",
    "button": {
      "label": "Learn More",
      "href": "/ministries/utalk-youth"
    }
  },
  {
    "id": 5,
    "slug": "cell-groups",
    "name": "Cell Groups",
    "image": "/imgs/ministries/cell-groups.jpg",
    "alt": "Cell group fellowship",
    "shout": "Worship · Word · Pray · Fellowship",
    "note": [
      "Small groups meeting in homes through the week — including Homecell every Saturday, 7:00–9:00 PM."
    ],
    "button": {
      "label": "Learn More",
      "href": "/ministries/cell-groups"
    }
  },
  {
    "id": 6,
    "slug": "women-ministry",
    "name": "Women Ministry",
    "image": "/imgs/ministries/women-ministry.jpg",
    "alt": "Women Ministry at MWC",
    "note": [
      "Empowering Women, Strengthening Faith."
    ],
    "button": {
      "label": "Learn More",
      "href": "/ministries/women-ministry"
    }
  }
];
