/* =====================================================================
 * EBF Kütüphanesi'nin yerleşimi: ana salon, bireysel odalar, grup salonları
 * ve bilgisayar sınıfı. Uygulama (index.html) ve QR etiketleri (qr.html) her
 * yeri buradan okur; yerleşim ya da kural değişince yalnızca bu dosya düzenlenir.
 *
 * Kaynak: Aralık 2026 fotoğraflarından çizilen EBF Kütüphanesi krokisi.
 * Ölçeksizdir (x sağa, y aşağı artar). Her alanın kendi çizimi vardır.
 *
 * Alan kuralları
 *   birim     "masa", "oda", "salon" ya da "bilgisayar" (ekrandaki sözcükler)
 *   kapasite  normal: birim başına kişi. Alanın hiçbir yerinde yer kalmayınca "yogun" olur.
 *   butun     true ise oda bir kişi ya da grup adına bütünüyle ayrılır.
 *   enAzKisi  ayıranın girmesi gereken en az kişi sayısı (yalnızca "butun" alanlar)
 *   enCokKisi birim başına en çok kişi; tek bir oda farklıysa kaydına yazılır
 *   esyaKurali  Dekanlık duyurusu: 15 dakikadan uzun ayrılan eşyasını yanına alır (uzun molada hatırlatılır)
 *   saat      [açılış, kapanış]. Dışında ayırma ve oturum yapılmaz, oturum kapanışı geçmez.
 *
 * Masa eklemek için ilgili grubun "masalar" listesine sıradaki boş kodla satır ekle.
 * Var olan kodları değiştirme: basılmış QR etiketleri ve 4 haneli kodlar koda bağlıdır.
 *
 * ozellik: "pencere", "priz", "lamba", "erisilebilir". Yalnızca yerinde
 * görüleni yaz. Hiçbir masada olmayan özelliğin süzgeci gizlenir.
 * ===================================================================== */
window.DD_YERLESIM = {
  tarih: "2026-12-29",
  alanlar: [
    {
      id: "salon", ad: "Ana salon", birim: "masa", esyaKurali: true, kapasite: { normal: 2, yogun: 4 },
      bolgeler: [
        { id: "acik", name: "Açık çalışma salonu" },
        { id: "duvar", name: "Duvar kenarı" },
        { id: "banko", name: "Banko yanı" }
      ],
      gruplar: [
        { kod: "S1", bolge: "acik", masalar: [{ id: "M-01", x: 640, y: 235, w: 56, h: 38, ozellik: ["pencere"] }, { id: "M-02", x: 698, y: 235, w: 56, h: 38 }, { id: "M-03", x: 756, y: 235, w: 56, h: 38 }] },
        { kod: "S2", bolge: "acik", masalar: [{ id: "M-04", x: 868, y: 235, w: 56, h: 38 }, { id: "M-05", x: 926, y: 235, w: 56, h: 38 }, { id: "M-06", x: 984, y: 235, w: 56, h: 38, ozellik: ["pencere"] }] },
        { kod: "S3", bolge: "acik", masalar: [{ id: "M-07", x: 640, y: 355, w: 56, h: 38 }, { id: "M-08", x: 698, y: 355, w: 56, h: 38 }, { id: "M-09", x: 756, y: 355, w: 56, h: 38 }] },
        { kod: "S4", bolge: "acik", masalar: [{ id: "M-10", x: 868, y: 355, w: 56, h: 38 }, { id: "M-11", x: 926, y: 355, w: 56, h: 38 }, { id: "M-12", x: 984, y: 355, w: 56, h: 38, ozellik: ["pencere"] }] },
        { kod: "S5", bolge: "acik", masalar: [{ id: "M-13", x: 640, y: 475, w: 56, h: 38, ozellik: ["pencere"] }, { id: "M-14", x: 698, y: 475, w: 56, h: 38 }, { id: "M-15", x: 756, y: 475, w: 56, h: 38 }] },
        { kod: "S6", bolge: "acik", masalar: [{ id: "M-16", x: 868, y: 475, w: 56, h: 38 }, { id: "M-17", x: 926, y: 475, w: 56, h: 38 }, { id: "M-18", x: 984, y: 475, w: 56, h: 38, ozellik: ["pencere"] }] },
        { kod: "S7", bolge: "acik", masalar: [{ id: "M-19", x: 640, y: 595, w: 41.5, h: 38 }, { id: "M-20", x: 683.5, y: 595, w: 41.5, h: 38 }, { id: "M-21", x: 727, y: 595, w: 41.5, h: 38 }, { id: "M-22", x: 770.5, y: 595, w: 41.5, h: 38 }] },
        { kod: "S8", bolge: "acik", masalar: [{ id: "M-23", x: 868, y: 595, w: 56, h: 38 }, { id: "M-24", x: 926, y: 595, w: 56, h: 38 }, { id: "M-25", x: 984, y: 595, w: 56, h: 38 }] },
        { kod: "S9", bolge: "acik", masalar: [{ id: "M-26", x: 948, y: 775, w: 32, h: 84 }] },
        { kod: "S10", bolge: "acik", masalar: [{ id: "M-27", x: 1010, y: 775, w: 32, h: 76 }, { id: "M-28", x: 1010, y: 853, w: 32, h: 76 }] },
        { kod: "S11", bolge: "acik", masalar: [{ id: "M-29", x: 1072, y: 775, w: 32, h: 62, ozellik: ["pencere"] }, { id: "M-30", x: 1072, y: 839, w: 32, h: 44 }, { id: "M-31", x: 1072, y: 885, w: 32, h: 44 }] },
        { kod: "S12", bolge: "acik", masalar: [{ id: "M-36", x: 886, y: 775, w: 32, h: 84 }] },
        { kod: "D1", bolge: "duvar", masalar: [{ id: "M-32", x: 568, y: 926, w: 34, h: 78 }] },
        { kod: "D2", bolge: "duvar", masalar: [{ id: "M-33", x: 632, y: 926, w: 34, h: 78 }] },
        { kod: "D3", bolge: "duvar", masalar: [{ id: "M-34", x: 696, y: 926, w: 34, h: 78 }] },
        { kod: "D4", bolge: "duvar", masalar: [{ id: "M-35", x: 760, y: 926, w: 34, h: 78 }] },
        { kod: "G", bolge: "banko", masalar: [{ id: "M-37", x: 923, y: 966, w: 26, h: 38 }, { id: "M-38", x: 950, y: 966, w: 26, h: 38 }] }
      ],

      cizim: {
        tumu: [40, 100, 1106, 926],            // geniş ekranda görünen alan
        dar: [552, 100, 590, 926],           // telefonda görünen alan
        zemin: [556, 800, 620, 800, 620, 160, 1060, 160, 1060, 600, 1072, 600, 1072, 750, 1130, 750, 1130, 1010, 556, 1010],
        duvar: [[560, 1010, 1130, 1010, 1130, 750, 1072, 750, 1072, 600, 1060, 600, 1060, 160, 620, 160, 620, 800, 560, 800]],
        pencere: [[620, 215, 620, 345], [620, 385, 620, 515],
          [1060, 200, 1060, 305], [1060, 340, 1060, 445], [1060, 475, 1060, 580], [1086, 750, 1106, 750], [1050, 1010, 1072, 1010]],
        cam: [[636, 160, 762, 160], [796, 160, 1045, 160]],
        acik: [556, 806, 556, 1004],           // koridora açılan taraf
        esya: [[624, 112, 432, 42], [838, 935, 82, 16], [838, 951, 14, 52], [1120, 800, 5, 130]],   // kitaplık, görevli bankosu, dünya haritası
        yazi: [[840, 139, "Kitaplık (cam kapıların arkasında)"], [886, 985, "Görevli"], [1092, 946, "Harita"], [840, 196, "Açık çalışma salonu", "area"], [604, 850, "← Koridor"], [681, 892, "Duvar kenarı"]],
        panel: [40, 118, 490, 890]             // geniş ekranda planın solundaki boşluk
      }
    },
    {
      id: "oda", ad: "Bireysel odalar", birim: "oda", esyaKurali: true, butun: true, enAzKisi: 1, enCokKisi: 2,
      not: "Kütüphanenin içindeki 6 odanın içi aynı: 1 masa ve 2 sandalye.",
      gruplar: [{ kod: "K", masalar: [1, 2, 3, 4, 5, 6].map((n, i) => ({ id: "K" + n, x: 66 + 70 * i, y: 968, w: 58, h: 34,
        oda: [60 + 70 * i, 890, 70, 120], kapi: [80 + 70 * i, 890, 112 + 70 * i, 890], sandalye: [[82 + 70 * i, 954], [108 + 70 * i, 954]] })) }],
      cizim: { tumu: [48, 796, 514, 226], zemin: [60, 804, 550, 804, 550, 1010, 60, 1010], duvar: [[60, 872, 60, 1010, 550, 1010]],
        pencere: [[90, 804, 170, 804], [190, 804, 270, 804], [290, 804, 370, 804], [390, 804, 470, 804]], yazi: [[290, 852, "Koridor"], [505, 852, "Ana salon →"]] }
    },
    {
      id: "grup", ad: "Grup salonları", birim: "salon", butun: true, enAzKisi: 4, saat: ["09:00", "17:30"],
      not: "Kütüphanenin dışındaki çalışma salonları.",
      kurallar: ["Kapıdaki duyuruya göre kullanmak için önce kütüphane şefliğine başvuruluyor. Uygulamadaki ayırma bu başvurunun yerine geçmez.", "09.00 ile 17.30 arasında açık.", "Yiyecek ve içecek getirmek yasak."],
      gruplar: [{ kod: "Salonlar", masalar: [
        { id: "SALON1", ad: "Salon 1", x: 1250, y: 365, w: 42, h: 80, oda: [1202, 330, 125, 181], enCokKisi: 6, kapi: [1290, 511, 1322, 511],
          sandalye: [[1241, 378], [1241, 405], [1241, 432], [1301, 378], [1301, 405], [1301, 432]] },
        { id: "SALON2", ad: "Salon 2", x: 1383, y: 250, w: 48, h: 165, oda: [1327, 215, 160, 255], enCokKisi: 12, kapi: [1450, 470, 1482, 470],
          sandalye: [[1374, 268], [1374, 300], [1374, 332], [1374, 364], [1374, 396], [1440, 274], [1440, 312], [1440, 350], [1440, 388], [1396, 241], [1418, 241], [1407, 424]] },
        { id: "SALON3", ad: "Salon 3", x: 1530, y: 365, w: 42, h: 80, oda: [1487, 330, 125, 181], enCokKisi: 7, kapi: [1540, 511, 1572, 511],
          sandalye: [[1521, 385], [1521, 425], [1581, 378], [1581, 405], [1581, 432], [1551, 356], [1528, 350]] },
        { id: "SALON4", ad: "Salon 4", x: 1262, y: 620, w: 46, h: 66, oda: [1202, 589, 150, 146], enCokKisi: 7, kapi: [1210, 735, 1242, 735],
          sandalye: [[1253, 638], [1253, 668], [1275, 611], [1296, 611], [1317, 638], [1317, 668], [1285, 695]] }
      ] }],
      cizim: { tumu: [1190, 203, 434, 546],
        pencere: [[1225, 330, 1305, 330], [1510, 330, 1590, 330], [1327, 240, 1327, 285], [1487, 240, 1487, 285], [1222, 589, 1330, 589]],
        cam: [[1327, 340, 1327, 505], [1487, 340, 1487, 505]],
        yazi: [[1407, 500, "Koridor"], [1372, 662, "Salon 4 merdivenin yanında.", "lbl bas"], [1372, 680, "Diğerlerine göre yeri tahmini.", "lbl bas"]] }
    },
    {
      id: "bilgisayar", ad: "Bilgisayar sınıfı", birim: "bilgisayar", kapasite: { normal: 1, yogun: 1 },
      not: "Fotoğraflarda 29 bilgisayar sayıldı. Sınıfın adı ve kütüphaneye göre yeri henüz bilinmiyor.",
      // Krokideki sıra düzeni aynı; telefonda dokunulabilsin diye aralıklar daraltıldı. tik: dokunma alanı
      gruplar: [{ kod: "B", masalar: [
        { id: "B1", x: 140, y: 73, w: 44, h: 54, sandalye: [[194, 100]], tik: [139, 72, 63, 56] },
        { id: "B2", x: 140, y: 129, w: 44, h: 54, sandalye: [[194, 156]], tik: [139, 128, 63, 56] },
        { id: "B3", x: 245, y: 73, w: 44, h: 54, sandalye: [[299, 100]], tik: [244, 72, 63, 56] },
        { id: "B4", x: 245, y: 129, w: 44, h: 54, sandalye: [[299, 156]], tik: [244, 128, 63, 56] },
        { id: "B5", x: 350, y: 73, w: 44, h: 54, sandalye: [[404, 100]], tik: [349, 72, 63, 56] },
        { id: "B6", x: 350, y: 129, w: 44, h: 54, sandalye: [[404, 156]], tik: [349, 128, 63, 56] },
        { id: "B7", x: 455, y: 73, w: 44, h: 54, sandalye: [[509, 100]], tik: [454, 72, 63, 56] },
        { id: "B8", x: 455, y: 129, w: 44, h: 54, sandalye: [[509, 156]], tik: [454, 128, 63, 56] },
        { id: "B9", x: 560, y: 73, w: 44, h: 54, sandalye: [[614, 100]], tik: [559, 72, 63, 56] },
        { id: "B10", x: 560, y: 129, w: 44, h: 54, sandalye: [[614, 156]], tik: [559, 128, 63, 56] },
        { id: "B11", x: 665, y: 73, w: 44, h: 54, sandalye: [[719, 100]], tik: [664, 72, 63, 56] },
        { id: "B12", x: 665, y: 129, w: 44, h: 54, sandalye: [[719, 156]], tik: [664, 128, 63, 56] },
        { id: "B13", x: 110, y: 262, w: 44, h: 54, sandalye: [[100, 289]], tik: [92, 261, 63, 56] },
        { id: "B14", x: 110, y: 318, w: 44, h: 54, sandalye: [[100, 345]], tik: [92, 317, 63, 56] },
        { id: "B15", x: 215, y: 321, w: 44, h: 54, sandalye: [[205, 348]], tik: [197, 320, 63, 56] },
        { id: "B16", x: 315, y: 321, w: 44, h: 54, sandalye: [[305, 348]], tik: [297, 320, 63, 56] },
        { id: "B17", x: 315, y: 377, w: 44, h: 54, sandalye: [[305, 404]], tik: [297, 376, 63, 56] },
        { id: "B18", x: 315, y: 433, w: 44, h: 54, sandalye: [[305, 460]], tik: [297, 432, 63, 56] },
        { id: "B19", x: 315, y: 488, w: 44, h: 54, sandalye: [[305, 515]], tik: [297, 487, 63, 56] },
        { id: "B20", x: 400, y: 321, w: 44, h: 54, sandalye: [[390, 348]], tik: [382, 320, 63, 56] },
        { id: "B21", x: 400, y: 377, w: 44, h: 54, sandalye: [[390, 404]], tik: [382, 376, 63, 56] },
        { id: "B22", x: 400, y: 433, w: 44, h: 54, sandalye: [[390, 460]], tik: [382, 432, 63, 56] },
        { id: "B23", x: 400, y: 488, w: 44, h: 54, sandalye: [[390, 515]], tik: [382, 487, 63, 56] },
        { id: "B24", x: 485, y: 321, w: 44, h: 54, sandalye: [[475, 348]], tik: [467, 320, 63, 56] },
        { id: "B25", x: 485, y: 377, w: 44, h: 54, sandalye: [[475, 404]], tik: [467, 376, 63, 56] },
        { id: "B26", x: 485, y: 433, w: 44, h: 54, sandalye: [[475, 460]], tik: [467, 432, 63, 56] },
        { id: "B27", x: 485, y: 488, w: 44, h: 54, sandalye: [[475, 515]], tik: [467, 487, 63, 56] },
        { id: "B28", x: 531, y: 321, w: 44, h: 54, sandalye: [[585, 348]], tik: [530, 320, 63, 56] },
        { id: "B29", x: 660, y: 321, w: 44, h: 54, sandalye: [[714, 348]], tik: [659, 320, 63, 56] }
      ] }],
      cizim: { tumu: [28, 14, 774, 564], zemin: [40, 60, 790, 60, 790, 436, 585, 436, 585, 566, 275, 566, 275, 436, 40, 436], duvar: [[40, 60, 790, 60, 790, 436, 585, 436, 585, 566, 275, 566, 275, 436, 40, 436, 40, 60]],
        pencere: [[55, 436, 210, 436], [645, 436, 765, 436]],
        cam: [[70, 60, 790, 60]], esya: [],
        yazi: [[415, 42, "Koridor"], [76, 84, "Kapı"], [400, 266, "Orta geçit"]] }
    }
  ]
};
