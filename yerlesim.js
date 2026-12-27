/* =====================================================================
 * EBF Kütüphanesi yerleşimi. Uygulama (index.html) ve QR etiketleri
 * (qr.html) masaları buradan okur; salon değişince yalnızca bu dosya
 * düzenlenir.
 *
 * Kaynak: Aralık 2026 fotoğraflarından çizilen EBF Kütüphanesi krokisi.
 * Koordinatlar krokiyle aynıdır, ölçeksizdir (x sağa, y aşağı artar).
 *
 * Masa eklemek için: ilgili grubun "masalar" listesine sıradaki boş
 * numarayla bir satır ekle, ör. { id: "M-36", x: 900, y: 400, w: 50, h: 38 }.
 * Var olan numaraları değiştirme: basılmış QR etiketleri ve 4 haneli
 * kodlar numaraya bağlıdır.
 *
 * ozellik: "pencere", "priz", "lamba", "erisilebilir". Yalnızca yerinde
 * görüleni yaz. Hiçbir masada olmayan özelliğin süzgeci gizlenir.
 * ===================================================================== */
window.DD_YERLESIM = {
  tarih: "2026-12-27",
  kapasite: { normal: 2, yogun: 4 },   // masa başına kişi. Hiçbir masada "normal" sayıda yer kalmayınca sınır "yogun" olur
  bolgeler: [
    { id: "acik", name: "Açık çalışma salonu" },
    { id: "duvar", name: "Duvar kenarı" }
  ],
  gruplar: [
    { kod: "S1", bolge: "acik", masalar: [
      { id: "M-01", x: 640, y: 230, w: 60, h: 38, ozellik: ["pencere"] }, { id: "M-02", x: 702, y: 230, w: 36, h: 38 }, { id: "M-03", x: 740, y: 230, w: 60, h: 38 }] },
    { kod: "S2", bolge: "acik", masalar: [
      { id: "M-04", x: 890, y: 230, w: 50, h: 38 }, { id: "M-05", x: 942, y: 230, w: 50, h: 38 }, { id: "M-06", x: 994, y: 230, w: 50, h: 38, ozellik: ["pencere"] }] },
    { kod: "S3", bolge: "acik", masalar: [
      { id: "M-07", x: 635, y: 340, w: 60, h: 38 }, { id: "M-08", x: 697, y: 340, w: 60, h: 38 }, { id: "M-09", x: 797, y: 340, w: 40, h: 38 }] },
    { kod: "S4", bolge: "acik", masalar: [
      { id: "M-10", x: 890, y: 340, w: 50, h: 38 }, { id: "M-11", x: 942, y: 340, w: 50, h: 38 }, { id: "M-12", x: 994, y: 340, w: 50, h: 38, ozellik: ["pencere"] }] },
    { kod: "S5", bolge: "acik", masalar: [
      { id: "M-13", x: 640, y: 465, w: 60, h: 38, ozellik: ["pencere"] }, { id: "M-14", x: 702, y: 465, w: 60, h: 38 }, { id: "M-15", x: 764, y: 465, w: 60, h: 38 }] },
    { kod: "S6", bolge: "acik", masalar: [
      { id: "M-16", x: 890, y: 465, w: 50, h: 38 }, { id: "M-17", x: 942, y: 465, w: 50, h: 38 }, { id: "M-18", x: 994, y: 465, w: 50, h: 38, ozellik: ["pencere"] }] },
    { kod: "S7", bolge: "acik", masalar: [
      { id: "M-19", x: 632, y: 690, w: 52, h: 38 }, { id: "M-20", x: 686, y: 690, w: 52, h: 38 }, { id: "M-21", x: 740, y: 690, w: 52, h: 38 }, { id: "M-22", x: 794, y: 690, w: 52, h: 38 }] },
    { kod: "S8", bolge: "acik", masalar: [
      { id: "M-23", x: 886, y: 618, w: 54, h: 38 }, { id: "M-24", x: 942, y: 618, w: 54, h: 38 }, { id: "M-25", x: 998, y: 618, w: 54, h: 38 }] },
    { kod: "S9", bolge: "acik", masalar: [
      { id: "M-26", x: 945, y: 790, w: 32, h: 84 }] },
    { kod: "S10", bolge: "acik", masalar: [
      { id: "M-27", x: 1006, y: 775, w: 32, h: 76 }, { id: "M-28", x: 1006, y: 853, w: 32, h: 76 }] },
    { kod: "S11", bolge: "acik", masalar: [
      { id: "M-29", x: 1072, y: 775, w: 32, h: 62, ozellik: ["pencere"] }, { id: "M-30", x: 1072, y: 839, w: 32, h: 44 }, { id: "M-31", x: 1072, y: 885, w: 32, h: 44 }] },
    { kod: "D1", bolge: "duvar", masalar: [{ id: "M-32", x: 568, y: 926, w: 34, h: 78 }] },
    { kod: "D2", bolge: "duvar", masalar: [{ id: "M-33", x: 632, y: 926, w: 34, h: 78 }] },
    { kod: "D3", bolge: "duvar", masalar: [{ id: "M-34", x: 696, y: 926, w: 34, h: 78 }] },
    { kod: "D4", bolge: "duvar", masalar: [{ id: "M-35", x: 760, y: 926, w: 34, h: 78 }] }
  ],

  /* Uygulamadan ayrılmayan alanlar: planda görünür, QR ile oturum açılmaz. */
  odalar: ["K1", "K2", "K3", "K4", "K5", "K6"].map((kod, i) => ({ kod, x: 60 + 70 * i, y: 890, w: 70, h: 120 })),
  odaNotu: "6 oda var, hepsinin içi aynı: 1 masa ve 2 sandalye. Plandaki yerleri temsilidir.",
  salonlar: [
    { ad: "Salon 1", tahmini: true, bilgi: "En az 6 sandalye görüldü.", x: 1202, y: 330, w: 125, h: 160, masa: [1250, 365, 42, 80],
      sandalye: [[1241, 385], [1241, 420], [1301, 385], [1301, 420], [1271, 356], [1271, 454]], kapi: 1208 },
    { ad: "Salon 2", bilgi: "En az 12 sandalye görüldü.", x: 1327, y: 215, w: 160, h: 275, masa: [1383, 262, 48, 170],
      sandalye: [[1374, 278], [1374, 312], [1374, 346], [1374, 380], [1374, 414], [1440, 284], [1440, 325], [1440, 366], [1440, 407], [1396, 253], [1418, 253], [1407, 441]], kapi: 1448 },
    { ad: "Salon 3", bilgi: "En az 7 sandalye görüldü.", x: 1487, y: 330, w: 125, h: 160, masa: [1530, 365, 42, 80],
      sandalye: [[1521, 385], [1521, 425], [1581, 378], [1581, 405], [1581, 432], [1551, 356], [1528, 350]], kapi: 1540 },
    { ad: "Salon 4", tahmini: true, bilgi: "Merdivenin yanında. İçi henüz görülmedi." }
  ],
  salonKurallari: [
    "Kullanmak için kütüphane şefliğine başvuruluyor.",
    "09.00 ile 17.30 arasında açık.",
    "Yiyecek ve içecek getirmek yasak.",
    "Küçük gruplar kabul edilmiyor. Alt sınırın 4 mü 6 kişi mi olduğu henüz kesin değil."
  ],

  /* Plan çizimi: [x1,y1, x2,y2, ...] */
  cizim: {
    tumu: [40, 100, 1106, 926],            // geniş ekranda görünen alan
    salon: [560, 100, 582, 926],           // telefonda ilk plan
    koridor: [48, 786, 514, 238],          // telefonda ikinci plan
    zemin: [60, 800, 620, 800, 620, 160, 1060, 160, 1060, 600, 1072, 600, 1072, 750, 1130, 750, 1130, 1010, 60, 1010],
    duvar: [[60, 872, 60, 1010, 1130, 1010, 1130, 750, 1072, 750, 1072, 600, 1060, 600, 1060, 160, 620, 160, 620, 800, 60, 800, 60, 812]],
    pencere: [[90, 800, 170, 800], [190, 800, 270, 800], [290, 800, 370, 800], [390, 800, 470, 800], [500, 800, 560, 800], [620, 215, 620, 345], [620, 385, 620, 515],
      [1060, 200, 1060, 305], [1060, 340, 1060, 445], [1060, 475, 1060, 580], [1086, 750, 1106, 750], [1050, 1010, 1072, 1010]],
    cam: [[60, 812, 60, 872], [636, 160, 762, 160], [796, 160, 1045, 160]],
    kitaplik: [624, 112, 432, 42],
    banko: [[838, 935, 82, 16], [838, 951, 14, 52], [926, 984, 34, 18]],
    cocukKapisi: [494, 1010, 36],
    avlu: [75, 118, 520, 660]
  }
};
