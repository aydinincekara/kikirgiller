/* KIKIRGİLLER AYARLARI
   Bu dosyayı oyun hazırlayabilir: Ayarlar, Etkinliği kuran için, Yayına hazırla. Elle de doldurabilirsin.
   Yeni sürüm yüklerken üzerine yazma ya da yazdıklarını yeni dosyaya taşı.
   Ölçüm kimlikleri boşken oyun hiçbir ölçüm yapmaz ve oyuncuya ölçüm izni sormaz.

   GOOGLE ANALYTICS (kaç kişi giriyor, şu an kaç kişi oynuyor, hangi sürüm, ekranın neresine basılıyor)
   1. analytics.google.com adresinde ücretsiz bir hesap ve mülk aç.
   2. Veri akışı olarak Web'i seç, oyunun GitHub Pages adresini yaz.
   3. Verilen "G-" ile başlayan Ölçüm Kimliğini googleAnalytics satırındaki tırnakların arasına yapıştır.

   MICROSOFT CLARITY (menülerde nereye basılıyor)
   1. clarity.microsoft.com adresinde ücretsiz bir proje aç, oyunun adresini yaz.
   2. Kurulum kodunun içindeki proje kimliğini (yaklaşık 10 harf ve rakam) clarity satırına yapıştır.
   Not: Microsoft, Clarity'nin 18 yaş altına yönelik sitelerde kullanılmasını istemiyor.
   Oyuncular arasında 18 yaşından küçükler olacaksa clarity satırını boş bırak.

   BİNA
   kat: binadaki kat sayısı (1 ile 5 arası).
   bina: kat krokilerinin ve öğrenilen yerlerin kodu. Buraya yazılınca bütün oyuncular aynı krokiyi görür.

   CANLI HARİTA (oyuncular birbirini krokide görür, buluşma çağrıları gelir)
   Oyunda aynı menüdeki Canlı bağlantı adımları bu iki satırın nereden alınacağını gösterir.
   Bu iki değer gizli değildir, veriyi Firebase kuralları korur.
   ornek: canlı bağlantı kurulana kadar örnek oyuncular dolaşsın mı (true ya da false).

   MENÜ PAROLASI
   parola: "Etkinliği kuran için" menüsünü açan 4 ile 8 rakam. Boş bırakılırsa menü parolasız açılır.
   Bu dosya herkese açık olduğu için parola gizli sayılmaz, yalnız oyuncular karıştırmasın diyedir. */
window.KIKIR_AYAR = {
  googleAnalytics: "G-Z2LN71BZRY",
  clarity: "",
  kat: 3,
  bina: "",
  firebase: {
    apiKey: "AIzaSyDWrft20xO6umKbM9tWnqjd82jtQgsDt2A",
    databaseURL: "https://kikirgiller-default-rtdb.firebaseio.com"
  },
  ornek: true,
  parola: "1234"
};
