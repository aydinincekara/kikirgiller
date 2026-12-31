/* KIKIRGİLLER AYARLARI
   Bu dosyayı bir kez doldur. Yeni sürüm yüklerken üzerine yazma ya da yazdıklarını yeni dosyaya taşı.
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
   bina: Keşif turunun sonunda kopyalanan bina kodu. Buraya yapıştırınca binayı bütün oyuncuların telefonu tanır. */
window.KIKIR_AYAR = {
  googleAnalytics: "",
  clarity: "",
  kat: 3,
  bina: ""
};
