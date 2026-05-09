export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  isSpicy?: boolean;
  isVegan?: boolean;
  isChefSpecial?: boolean;
  image?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "starters",
    title: "Başlangıçlar",
    items: [
      {
        id: "s1",
        name: "Humus",
        description: "Tahin, nohut, limon ve sızma zeytinyağı ile hazırlanan klasik Lübnan mezesi.",
        price: 180,
        isVegan: true,
      },
      {
        id: "s2",
        name: "Acılı Ezme",
        description: "İnce kıyım domates, biber, soğan, nar ekşisi ve ceviz.",
        price: 160,
        isSpicy: true,
        isVegan: true,
      },
      {
        id: "s3",
        name: "Mütebbel",
        description: "Közlenmiş patlıcan, tahin ve süzme yoğurt.",
        price: 190,
      }
    ]
  },
  {
    id: "kebabs",
    title: "Kebaplar",
    items: [
      {
        id: "k1",
        name: "Adana Kebap",
        description: "Zırh ile çekilmiş kuzu eti, közlenmiş domates ve biber eşliğinde.",
        price: 450,
        isSpicy: true,
        isChefSpecial: true,
      },
      {
        id: "k2",
        name: "Urfa Kebap",
        description: "Acısız, zırh ile çekilmiş kuzu eti, özel baharatlarla.",
        price: 450,
      },
      {
        id: "k3",
        name: "Ali Nazik",
        description: "Köz patlıcan yatağında, süzme yoğurt ve özel soslu kuzu şiş.",
        price: 520,
        isChefSpecial: true,
      }
    ]
  },
  {
    id: "steaks",
    title: "Izgara Etler",
    items: [
      {
        id: "m1",
        name: "Kuzu Küşleme",
        description: "Kuzunun en yumuşak bölgesinden, özel terbiye edilmiş şiş.",
        price: 680,
        isChefSpecial: true,
      },
      {
        id: "m2",
        name: "Dana Şaşlık",
        description: "Özel sosla marine edilmiş ince dilim dana eti ve soğan halkaları.",
        price: 650,
      }
    ]
  },
  {
    id: "desserts",
    title: "Tatlılar",
    items: [
      {
        id: "d1",
        name: "Fıstıklı Katmer",
        description: "İncecik yufka, bol fıstık ve kaymak ile fırınlanmış Gaziantep klasiği.",
        price: 320,
        isChefSpecial: true,
      },
      {
        id: "d2",
        name: "Sütlaç",
        description: "Fırınlanmış taş fırın sütlacı, fındık serpmeli.",
        price: 180,
      }
    ]
  }
];
