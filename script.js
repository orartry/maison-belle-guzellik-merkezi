const form = document.getElementById("contactForm");
const button = document.getElementById("submitBtn");
const buttonText = document.getElementById("buttonText");
const statusBox = document.getElementById("formStatus");
const frame = document.getElementById("formFrame");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

let sending = false;
let waitingTimer;

form.addEventListener("submit", event => {
  if (!form.reportValidity()) {
    event.preventDefault();
    return;
  }
  if (sending) {
    event.preventDefault();
    return;
  }

  sending = true;
  button.disabled = true;
  buttonText.textContent = "Gönderiliyor...";
  statusBox.className = "";
  statusBox.style.display = "none";

  // Form yanıtı iframe'e geldiğinde geri bildirim ver.
  // Tarayıcılar arası yükleme davranışı nedeniyle bu, e-posta teslimatının kesin teyidi değildir.
  waitingTimer = window.setTimeout(() => {
    if (sending) {
      sending = false;
      button.disabled = false;
      buttonText.textContent = "Mesajımı Gönder";
      statusBox.textContent = "İstek tamamlandı. E-posta teslimatını Apps Script > Yürütmeler bölümünden kontrol edebilirsiniz.";
      statusBox.className = "success";
      statusBox.style.display = "block";
      form.reset();
    }
  }, 3500);
});

frame.addEventListener("load", () => {
  if (!sending) return;
  window.clearTimeout(waitingTimer);
  sending = false;
  button.disabled = false;
  buttonText.textContent = "Mesajımı Gönder";
  statusBox.textContent = "Form gönderim isteği tamamlandı. E-posta teslimatını Apps Script > Yürütmeler bölümünden kontrol edebilirsiniz.";
  statusBox.className = "success";
  statusBox.style.display = "block";
  form.reset();
});
