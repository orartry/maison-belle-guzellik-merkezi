const EMAIL_ADDRESS = "orhanarslan009@gmail.com";

function doPost(e) {
  try {
    const data = e.parameter || {};

    // Basit spam tuzağı
    if (data.website) {
      return HtmlService.createHtmlOutput("İşlem reddedildi.");
    }

    const name = String(data.name || "").trim();
    const phone = String(data.phone || "").trim();
    const email = String(data.email || "").trim();
    const subject = String(data.subject || "").trim();
    const message = String(data.message || "").trim();

    if (!name || !phone || !email || !subject || message.length < 5) {
      throw new Error("Eksik veya geçersiz form bilgisi.");
    }

    if (name.length > 100 || phone.length > 20 ||
        email.length > 150 || subject.length > 100 ||
        message.length > 3000) {
      throw new Error("Form bilgileri izin verilen uzunluğu aşıyor.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Geçersiz e-posta adresi.");
    }

    const safeSubject = subject.replace(/[\r\n]/g, " ");
    const mailBody =
      "YENİ GÜZELLİK MERKEZİ İLETİŞİM FORMU\n\n" +
      "Ad Soyad: " + name + "\n" +
      "Telefon: " + phone + "\n" +
      "E-posta: " + email + "\n" +
      "İlgilendiği Hizmet: " + safeSubject + "\n\n" +
      "MESAJ:\n" + message + "\n\n" +
      "Gönderim Tarihi: " + new Date().toLocaleString("tr-TR");

    MailApp.sendEmail({
      to: EMAIL_ADDRESS,
      subject: "Yeni Web Sitesi Talebi: " + safeSubject,
      body: mailBody,
      replyTo: email,
      name: "Güzellik Merkezi Web Formu"
    });

    return HtmlService.createHtmlOutput("<h3>Mesajınız alındı.</h3>");
  } catch (error) {
    console.error(error);
    return HtmlService.createHtmlOutput("<h3>Gönderim sırasında hata oluştu.</h3>");
  }
}
