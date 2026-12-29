# Kullanım Kılavuzu

Uygulama adresi: **https://ahmetberakiziloglu.github.io/akilli-kutuphane-projesi/**

## Öğrenciler için

### Kurallar
- Masayı QR kodu okutarak alırsın; masa **3 saatliğine** senin olur.
- Kısa bir ara için **15 dakikalık mola** başlatabilirsin. 15 dakika içinde dönüp *Moladan döndüm*'e basmazsan masa **otomatik olarak boşalır**.
- Masadan uzun süre ayrılacaksan *Süreyi bitir ve masadan ayrıl*'a bas ki başkası kullanabilsin.
- Adın, numaran veya e-postan istenmez. Uygulama sana yalnızca rastgele bir anonim kimlik verir.

### Adım adım

1. **Boş masa bul.** Uygulamayı aç. Üstteki kart kaç masanın boş olduğunu gösterir. Masalar yeşil (**BOŞ**), kırmızı (**DOLU**) ya da turuncu (**MOLADA**) renkte listelenir. *Boş* filtresine veya *Sessiz Salon* / *Grup Çalışma Alanı* bölgelerine dokunarak listeyi daraltabilirsin. *Salon haritası* sekmesi masaları salondaki yerleşimine göre kuşbakışı gösterir.
   ![Ana ekran](ekran-goruntuleri/01-ana-ekran.png)
2. **QR kodu okut.** Masadaki etiketi telefonunun kamerasıyla okut; masa sayfası açılır. Kameran çalışmıyorsa *QR tara / Masa seç* ekranında etiketin altındaki **4 haneli masa kodunu** gir.
   ![QR tara / Masa seç](ekran-goruntuleri/03-qr-masa-sec.png)
3. **Çalışmaya başla.** *Bu masada çalışmaya başla*'ya bas. Geri sayım başlar.
   ![Aktif oturum](ekran-goruntuleri/05-aktif-oturum.png)
4. **Mola ver.** *15 dk molaya çık*'a bas. Molanın bitmesine 3 dakika kala telefonun titrer ve uyarı çıkar. Döndüğünde *Moladan döndüm*'e bas.
   ![Mola](ekran-goruntuleri/06-mola.png)
5. **Ayrıl.** İşin bitince *Süreyi bitir ve masadan ayrıl*'a bas.

**İpucu:** Tarayıcı menüsünden *Ana ekrana ekle* seçeneğiyle uygulamayı telefonuna kurabilirsin. Ayarlar (⚙️) ekranından *Bildirimler › İzin ver* ile ekran kapalıyken de mola uyarısı alabilirsin.

## Araştırmacı için

### Paneli açma
- Ana ekrandaki **Dijital Düzen** başlığına art arda **5 kez** dokun ya da adresin sonuna `?admin=1` ekle. Alt menüde **Araştırma** sekmesi belirir.
- Paneli kapatmak için ⚙️ › *Araştırmacı paneli › Kapat*. Panel, tarayıcı sekmesi kapanınca da kendiliğinden gizlenir.

### Panelde neler var?
- Ortalama oturum süresi (molalar dahil) ve ortalama mola süresi
- Başlatılan oturum ve anonim kullanıcı sayısı, otomatik boşa düşme sayısı, ortalama masa bulma süresi
- Masa bazlı kullanım dağılımı grafiği
- Zaman damgalı anonim olay kayıtları
- **CSV aktar** (Excel/SPSS için) ve **JSON aktar** (alan sözlüğü dahil)

![Araştırmacı paneli](ekran-goruntuleri/07-arastirma-paneli.png)

### Sunum / demo için hızlı test modu
⚙️ › **Hızlı test modu**'nu aç: 1 dakika 1 saniyeye iner. 3 saatlik oturum 3 dakikada, 15 dakikalık mola 15 saniyede biter. Ekranın üstünde turuncu bir uyarı bandı görünür. Bu modda üretilen kayıtlar `hizli_mod = true` olarak işaretlenir; analizden önce filtrele. Demodan sonra modu kapat ve gerekiyorsa ⚙️ › *Tüm verileri sıfırla* ile test verilerini temizle.

Önerilen 3 dakikalık demo akışı:
1. Ana ekranda boş/dolu/molada sayaçlarını göster.
2. Bir masanın QR etiketini telefonla okut → *Çalışmaya başla*.
3. *Molaya çık* → 12. saniyede uyarı çıkar → beklersen 15. saniyede masa otomatik boşalır.
4. Başlığa 5 kez dokun → Araştırma panelinde az önceki olayları ve CSV dışa aktarımını göster.

## Kütüphane görevlisi / kurulum için

1. **Etiketleri bas.** `…/qr.html` sayfasını aç, *Uygulama adresi* alanının doğru olduğunu kontrol et, *Yazdır*'a bas. Her etikette masa kodu, QR kod ve 4 haneli yedek kod bulunur. PVC etikete veya laminasyonlu yapışkanlı kâğıda bas.
   ![QR etiketleri](ekran-goruntuleri/10-qr-etiketleri.png)
2. **Etiketleri yapıştır.** Masa yüzeyini temizle; etiketi oturan kişinin rahatça okutabileceği köşeye yapıştır. Oda ve grup salonu etiketi kapıya, bilgisayar etiketi masasına yapıştırılır. M ile başlayanlar ana salonun masaları, K1–K6 bireysel odalar, B1–B29 bilgisayarlardır (B13 ve B14 yok, orası görevlinin masası); hangi kodun neresi olduğu uygulamadaki planda görünür. Tek bir masanın QR kodunu uygulamada masa detayının altındaki *Masanın QR kodu* bölümünden PNG veya SVG olarak da indirebilirsin.
3. **Bilgilendirme panolarını as.** Girişe ve salonlara kuralları anlatan A4 panoları, masalara akrilik bilgilendirme standlarını yerleştir.
4. **Canlı modu aç.** Tüm öğrencilerin aynı masa durumunu görmesi için Firebase kurulumunu yap ([teknik rapor §7](teknik-rapor.md#7-firebase-ile-canlı-senkronizasyon-kurulumu)). Kurulum yapılmazsa uygulama "Yerel görünüm" modunda çalışır ve her telefon yalnızca kendi kaydını görür.

## Sık sorulan sorular

**Masa uygulamada boş görünüyor ama birisi oturuyor.** O kişi QR okutmamış olabilir. Lütfen başka bir masa seç; gerekirse görevliye bildir.

**İki masayı aynı anda alabilir miyim?** Hayır. Yeni bir masaya geçmek için önce mevcut oturumunu bitirmelisin.

**Telefonum kapanırsa süre bozulur mu?** Hayır. Süre, başlangıç ve bitiş zamanından hesaplanır; uygulamayı yeniden açtığında doğru kalan süreyi görürsün.

**Verilerim nereye gidiyor?** Yalnızca anonim kimliğin, masa kodu ve zaman bilgisi kaydedilir. Kimliğini belirleyen hiçbir bilgi toplanmaz.
