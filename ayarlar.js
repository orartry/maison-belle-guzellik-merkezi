/**
 * ============================================================
 *  LİNEA MOBİLYA — SİTE AYARLARI (LOGO, RESİM & ÜRÜN YÖNETİMİ)
 * ============================================================
 *  Logo, görsel, iletişim bilgileri ve ürünleri HTML/CSS
 *  kodlarına dokunmadan doğrudan bu dosyadan değiştirebilirsiniz.
 *
 *  Kendi görsellerinizi kullanmak için:
 *  1) Dosyaları 'assets/' klasörüne atın (örn: assets/logo.png).
 *  2) Aşağıdaki ilgili alana "assets/logo.png" yazın.
 * ============================================================
 */

const SITE_AYARLARI = {
  // --- MARKA & LOGO ---
  markaAdi: "LİNEA",
  markaAltYazi: "MOBİLYA",
  logoHarf: "L", // Resim logo yoksa görünecek harf
  logoResmi: "", // Örn: "assets/logo.png" (Boş bırakırsanız yukarıdaki harf + yazı görünür)
  sayfaBasligi: "Linea Mobilya | Modern Mobilya İmalat & Proje Çözümleri",

  // --- ANA GÖRSELLER ---
  heroArkaPlan: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=80",
  hakkimizdaGorseli: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80",

  // --- İLETİŞİM BİLGİLERİ ---
  adres: "Organize Sanayi Bölgesi, 12. Cadde No:45, Kayseri / Türkiye",
  telefonGosterim: "+90 (352) 000 00 00",
  telefonLink: "tel:+903520000000",
  eposta: "info@lineamobilya.com",
  calismaSaatleri: "Pazartesi – Cumartesi: 08:30 – 18:30",

  // --- ÜRÜN KOLEKSİYONLARI ---
  // Yeni ürün eklemek için bir bloğu kopyalayıp virgülle ayırarak yapıştırın.
  // Kategoriler: "oturma", "yemek", "yatak", "ofis"
  urunler: [
    {
      baslik: "Nordic Modüler Köşe Koltuk",
      kategori: "oturma",
      kategoriEtiketi: "Oturma Grupları",
      kisaBilgi: "Gürgen iskelet · Özel ölçü üretim",
      resim: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
      aciklama: "Geniş oturum alanı ve minimalist ahşap ayaklarıyla modern yaşam alanları için tasarlanmış modüler köşe koltuk takımı.",
      malzeme: "Fırınlanmış gürgen iskelet, 32 DNS HR sünger, leke tutmaz keten kumaş",
      olcu: "320 x 180 x 78 cm (Özel ölçü üretilebilir)",
      sure: "20 - 25 İş Günü"
    },
    {
      baslik: "Milano Masif Yemek Masası",
      kategori: "yemek",
      kategoriEtiketi: "Yemek Odası",
      kisaBilgi: "Amerikan ceviz · Çelik ayak",
      resim: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
      aciklama: "Doğal damar dokusu korunmuş ceviz tablası ve heykelsi ayak geometrisiyle öne çıkan modern yemek masası.",
      malzeme: "1. sınıf Amerikan ceviz kaplama, fırçalanmış mat lake, elektrostatik boyalı çelik ayak",
      olcu: "220 x 100 x 75 cm (8-10 kişilik)",
      sure: "15 - 20 İş Günü"
    },
    {
      baslik: "Aura Minimal Yatak Odası Takımı",
      kategori: "yatak",
      kategoriEtiketi: "Yatak Odası",
      kisaBilgi: "Doğal meşe · Kumaş başlık",
      resim: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
      aciklama: "Sıcak ahşap tonları ve sade çizgileriyle sakin bir uyku ortamı sunan komple yatak odası seti.",
      malzeme: "MDF üzeri doğal meşe kaplama, yumuşak dokulu kumaş başlık, yavaşlatıcılı ray sistemi",
      olcu: "Yatak: 180 x 200 cm · Komodin: 55 x 42 cm",
      sure: "25 - 30 İş Günü"
    },
    {
      baslik: "Vega Yönetici & Toplantı Grubu",
      kategori: "ofis",
      kategoriEtiketi: "Ofis & Proje",
      kisaBilgi: "Mat lake · Kablo kanallı tasarım",
      resim: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
      aciklama: "Kurumsal ofisler ve toplantı salonları için entegre priz ve kablo yönetim sistemine sahip prestijli masa serisi.",
      malzeme: "Çizilmeye dayanıklı mat lake, gizli kablo kanalı, antrasit metal taşıyıcı konstrüksiyon",
      olcu: "260 x 110 x 75 cm (Modüler uzatma seçenekli)",
      sure: "15 - 20 İş Günü"
    },
    {
      baslik: "Siena Tekli Berjer & Puf",
      kategori: "oturma",
      kategoriEtiketi: "Oturma Grupları",
      kisaBilgi: "Kayın iskelet · Bouclé kumaş",
      resim: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
      aciklama: "Otel lobileri, kafeler ve ev yaşam alanları için ergonomi ile şıklığı buluşturan tasarım berjer.",
      malzeme: "Masif kayın iskelet, bouclé dokulu kumaş, CNC şekillendirilmiş ahşap kolçaklar",
      olcu: "78 x 82 x 74 cm",
      sure: "12 - 15 İş Günü"
    },
    {
      baslik: "Forma Ahşap Konsol & TV Ünitesi",
      kategori: "yemek",
      kategoriEtiketi: "Yemek Odası",
      kisaBilgi: "Oluklu meşe · Frenli sistem",
      resim: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80",
      aciklama: "Dikey oluklu ahşap yüzey işçiliği ve geniş iç depolama hacmiyle modern yemek ve salon dekorasyonunun tamamlayıcısı.",
      malzeme: "Flüt (oluklu) doğal meşe kapak, frenli menteşe, metal ayak sistemi",
      olcu: "210 x 45 x 80 cm",
      sure: "18 - 22 İş Günü"
    }
  ]
};
