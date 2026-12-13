// Kafe ma'lumotlari va menyu.
// Saytdagi hamma matn, narx va kontaktlar shu faylda: o'zgartirish uchun faqat shu yerni tahrirlang.
// Narxlar so'mda, bo'sh joysiz yoziladi (45000).
// Taomga rasm qo'shish: rasmni img/ papkasiga qo'ying va taomga rasm: "img/osh.jpg" deb yozing.

window.CAFE = {
  nomi: "Kafe Restoran",
  telefon: "+998 90 555 00 00",
  telegram: "kafe_restoran",          // Buyurtmalar keladigan Telegram username (@ belgisisiz)
  instagram: "kafe_restoran",
  manzil: "Toshkent shahri, Yunusobod tumani",
  moljal: "Moʻljal: metro bekatidan 5 daqiqa piyoda",
  ishVaqti: "Har kuni 09:00 – 23:00",
  ochilish: 9,
  yopilish: 23,
  orinlar: 120,
  yetkazish: { narx: 15000, bepulDan: 200000, vaqt: "40–60 daqiqa" },

  kategoriyalar: [
    { id: "milliy", nomi: "Milliy taomlar", rasm: "osh" },
    { id: "kabob", nomi: "Kaboblar", rasm: "kabob" },
    { id: "somsa", nomi: "Somsa va non", rasm: "somsa" },
    { id: "salat", nomi: "Salatlar", rasm: "salat" },
    { id: "ichimlik", nomi: "Ichimliklar", rasm: "choy" },
    { id: "shirin", nomi: "Shirinliklar", rasm: "shirin" }
  ],

  taomlar: [
    { id: "toshkent-oshi", kat: "milliy", nomi: "Toshkent oshi", tavsif: "Devzira guruch, sariq sabzi, qoʻy goʻshti, bedana tuxumi va qazi bilan", vazn: "350 g", narx: 45000, ommabop: true },
    { id: "samarqand-oshi", kat: "milliy", nomi: "Samarqand oshi", tavsif: "Qatlam-qatlam damlangan, goʻshti ustiga terilgan", vazn: "350 g", narx: 48000 },
    { id: "lagmon", kat: "milliy", nomi: "Qovurma lagʻmon", tavsif: "Qoʻlda choʻzilgan xamir, mol goʻshti, sabzavotlar", vazn: "400 g", narx: 38000, ommabop: true },
    { id: "manti", kat: "milliy", nomi: "Manti", tavsif: "Qoʻy goʻshti va dumba, qatiq bilan, 5 dona", vazn: "5 dona", narx: 35000 },
    { id: "shurva", kat: "milliy", nomi: "Shoʻrva", tavsif: "Qoʻy goʻshti, kartoshka, noʻxat, koʻkat", vazn: "450 ml", narx: 35000 },
    { id: "mastava", kat: "milliy", nomi: "Mastava", tavsif: "Guruchli shoʻrva, qatiq va koʻkat bilan", vazn: "450 ml", narx: 30000 },
    { id: "dimlama", kat: "milliy", nomi: "Dimlama", tavsif: "Goʻsht va sabzavotlar oʻz shirasida dimlangan", vazn: "400 g", narx: 42000 },

    { id: "qoy-kabob", kat: "kabob", nomi: "Qoʻy goʻshti kabob", tavsif: "Bir six, piyoz va non bilan", vazn: "1 six", narx: 22000, ommabop: true },
    { id: "mol-kabob", kat: "kabob", nomi: "Mol goʻshti kabob", tavsif: "Bir six, marinadlangan", vazn: "1 six", narx: 20000 },
    { id: "lula-kabob", kat: "kabob", nomi: "Lula kabob", tavsif: "Qiyma goʻsht, ziravorlar bilan", vazn: "1 six", narx: 20000 },
    { id: "jigar-kabob", kat: "kabob", nomi: "Jigar kabob", tavsif: "Jigar va dumba", vazn: "1 six", narx: 18000 },
    { id: "tovuq-kabob", kat: "kabob", nomi: "Tovuq kabob", tavsif: "Tovuq soni, yumshoq marinad", vazn: "1 six", narx: 16000 },

    { id: "tandir-somsa", kat: "somsa", nomi: "Tandir somsa", tavsif: "Qoʻy goʻshti va piyoz, tandirda yopilgan", vazn: "1 dona", narx: 10000, ommabop: true },
    { id: "qovoq-somsa", kat: "somsa", nomi: "Qovoqli somsa", tavsif: "Mavsumiy, shirin qovoq bilan", vazn: "1 dona", narx: 8000 },
    { id: "patir", kat: "somsa", nomi: "Patir non", tavsif: "Qatlamli, sutli xamirdan", vazn: "1 dona", narx: 8000 },
    { id: "tandir-non", kat: "somsa", nomi: "Tandir non", tavsif: "Issiq, sedana sepilgan", vazn: "1 dona", narx: 5000 },

    { id: "achchiq-chuchuk", kat: "salat", nomi: "Achchiq-chuchuk", tavsif: "Pomidor, piyoz, achchiq qalampir, rayhon", vazn: "250 g", narx: 15000 },
    { id: "toshkent-salat", kat: "salat", nomi: "Toshkent salati", tavsif: "Turp, mol goʻshti, tuxum, qovurilgan piyoz", vazn: "250 g", narx: 30000 },
    { id: "olivye", kat: "salat", nomi: "Olivye", tavsif: "Klassik retsept", vazn: "250 g", narx: 22000 },
    { id: "sezar", kat: "salat", nomi: "Sezar tovuq bilan", tavsif: "Aysberg, tovuq, parmezan, krutonlar", vazn: "250 g", narx: 32000 },

    { id: "kok-choy", kat: "ichimlik", nomi: "Koʻk choy", tavsif: "Choynakda", vazn: "1 choynak", narx: 8000 },
    { id: "qora-choy", kat: "ichimlik", nomi: "Qora choy", tavsif: "Choynakda", vazn: "1 choynak", narx: 8000 },
    { id: "limon-choy", kat: "ichimlik", nomi: "Limonli choy", tavsif: "Limon va asal bilan", vazn: "1 choynak", narx: 12000 },
    { id: "kompot", kat: "ichimlik", nomi: "Uy kompoti", tavsif: "Mavsumiy mevalardan", vazn: "1 l", narx: 18000 },
    { id: "ayron", kat: "ichimlik", nomi: "Ayron", tavsif: "Sovuq, yalpiz bilan", vazn: "300 ml", narx: 10000 },
    { id: "suv", kat: "ichimlik", nomi: "Mineral suv", tavsif: "Gazli yoki gazsiz", vazn: "0,5 l", narx: 7000 },

    { id: "chakchak", kat: "shirin", nomi: "Chak-chak", tavsif: "Asal va yongʻoq bilan", vazn: "150 g", narx: 20000 },
    { id: "paxlava", kat: "shirin", nomi: "Paxlava", tavsif: "Yongʻoqli, qatlamli", vazn: "2 boʻlak", narx: 25000 },
    { id: "muzqaymoq", kat: "shirin", nomi: "Muzqaymoq", tavsif: "Uch shar, tanlagan taʼmingizda", vazn: "3 shar", narx: 18000 }
  ]
};
