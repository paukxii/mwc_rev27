export interface Leader {
  slug: string;
  name: string;
  position: string;
  image: string;
  alt: string;
  /** Optional — shown on the leader page only when filled in. */
  fbLink?: string;
  bio?: string;
  favoriteVerse?: string;
}

export const LEADERS: Leader[] = [
  {
    slug: "senior-pastor",
    name: "Rev. Khin San Maw",
    position: "Lead Pastor",
    image: "/imgs/leaders/khin-san-maw.jpg",
    alt: "Rev. Khin San Maw with her husband",
    fbLink: "https://www.facebook.com/profile.php?id=100065687881197",
    bio: "Pastor Khin San Maw is an ordained minister who has devoted her life to God, driven by a passion to know the Truth, to walk in Truth, and to teach the Truth. She was born in Myanmar and accepted Jesus Christ as her Savior and Lord in February 1986. Having received her calling from God, she has been serving Him for over 30 years in various capacities in ministry. In 2015, she became the founder and lead pastor of Myanmar Worship Center, USA.\n\nHer education includes a 'Bachelor of Arts' degree from Yangon University and a 'Diploma in Biblical Studies' from FGBTC, RBTC-Singapore (2005), and RBTC-USA (2018). She has been happily married to Do Mung for 19 blessed years, and they have three beautiful children: Glory Lun (17 years), Victoria Saan (14 years), and Josiah Kim (11 years).\n\nHer ultimate desire is to see the body of Christ working together as a mighty army of God for the great harvest by the power of the Holy Spirit.",
    favoriteVerse: "I can do all things through Christ who strengthens me. Romans 11:36 For of Him and through Him and to Him are all things, to whom be glory. \n#Philippines 4:13",
  },
  {
    slug: "associate-pastor",
    name: "Rev. Joseph Siang",
    position: "Associate Pastor",
    image: "/imgs/leaders/joseph-siang.jpg",
    alt: "Rev. Joseph Siang with his wife Esther",
    fbLink: "https://www.facebook.com/jozeph.hon",
    bio: "Joseph Siang is serving as an associate pastor in Myanmar Worship Center. He is responsible for the worship team and he is one of the leaders in home-fellowship. \n\n Joseph Siang was born and raised in Myanmar within christian family. Joseph’s parents, Pa Kham Cin Lian and Nu Ning Ngaih Ciin, were the first to introduce him to the essence of God’s presence at home. He became born-again christian at the age of 12 and was baptized in the Spirit soon after. Joseph studied in Evangel Bible College (EBC) and received a B.A degree in Bible-Theology in 2009. He also had received Diploma certificates from Full Gospel Bible Training Center (FGBTC) and Victory College (VC). Joseph Siang had his first ministry experience in 2009 when he led the Youth Center in Malaysia. Joseph Siang and his wife, Esther Man, live in Jenks with their three beautiful daughters.",
    favoriteVerse: "Very truly I tell You, unless a kernel of wheat falls to the ground and dies, it remains only a single seed. But if it dies, it produces many seeds. \n#John 12:24 NIV",
  },
  {
    slug: "youth-pastor",
    name: "Rev. Thaw So",
    position: "Youth Pastor",
    image: "/imgs/leaders/thaw-so.jpg",
    alt: "Rev. Thaw So",
    fbLink: "https://www.facebook.com/profile.php?id=100008000987381",
    bio: "",
    favoriteVerse: "",
  },
  {
    slug: "evangelist",
    name: "Rev. Sam Myat",
    position: "Evangelist",
    image: "/imgs/leaders/sam-myat.jpg",
    alt: "Rev. Sam Myat",
    fbLink: "https://www.facebook.com/myataye.tun",
    bio: "",
    favoriteVerse: "Go therefore and Make Disciples of all nations...\n#Matthew 28:19",
  },
  {
    slug: "helping-minister",
    name: "Rev. Bawi Mang",
    position: "Helping Minister",
    image: "/imgs/leaders/bawi-mang.jpg",
    alt: "Rev. Bawi Mang",
    fbLink: "https://www.facebook.com/atoo.htoo",
    bio: "",
    favoriteVerse: "",
  },
];