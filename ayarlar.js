/* KIKIRGİLLER AYARLARI
   Yeni sürüm yüklerken bu dosyanın üzerine yazma, içindeki değerler sana ait.
   Ölçüm kimlikleri boşken oyun hiçbir ölçüm yapmaz ve oyuncuya ölçüm izni sormaz.

   GOOGLE ANALYTICS (kaç kişi giriyor, hangi sürüm seviliyor, nereye basılıyor)
   1. analytics.google.com adresinde ücretsiz bir hesap ve mülk aç.
   2. Veri akışı olarak Web'i seç, oyunun GitHub Pages adresini yaz.
   3. Verilen "G-" ile başlayan Ölçüm Kimliğini googleAnalytics satırındaki tırnakların arasına yapıştır.

   MICROSOFT CLARITY
   1. clarity.microsoft.com adresinde ücretsiz bir proje aç, oyunun adresini yaz.
   2. Kurulum kodunun içindeki proje kimliğini (yaklaşık 10 harf ve rakam) clarity satırına yapıştır.
   Not: Microsoft, Clarity'nin 18 yaş altına yönelik sitelerde kullanılmasını istemiyor.
   Oyuncular arasında 18 yaşından küçükler olacaksa clarity satırını boş bırak.

   CANLI HARİTA (arkadaşlar birbirini görür)
   Firebase'deki apiKey ve databaseURL. Bu iki değer gizli değildir, veriyi Firebase kuralları korur.

   MENÜ PAROLASI
   parola: Ayarlar'daki "Etkinliği kuran için" menüsünü açan 4 ile 8 rakam. Boş bırakılırsa menü parolasız açılır.
   Bu dosya herkese açık olduğu için parola gizli sayılmaz, yalnız oyuncular karıştırmasın diyedir.

   alan ve ornek yalnız eski sürümler (surumler klasörü) içindir. */
window.KIKIR_AYAR = {
  googleAnalytics: "G-Z2LN71BZRY",
  clarity: "",
  alan: "",
  firebase: {
    apiKey: "AIzaSyDWrft20xO6umKbM9tWnqjd82jtQgsDt2A",
    databaseURL: "https://kikirgiller-default-rtdb.firebaseio.com"
  },
  ornek: true,
  parola: "1234"
};
