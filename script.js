document.addEventListener("DOMContentLoaded", () => {
  const ayar = typeof SITE_AYARLARI !== "undefined" ? SITE_AYARLARI : null;

  // 1) ayarlar.js varsa logo, görseller, iletişim ve ürünleri otomatik uygula
  if (ayar) {
    if (ayar.sayfaBasligi) {
      document.title = ayar.sayfaBasligi;
    }

    // Logo oluşturucu (Header & Footer)
    const renderTextLogo = (el) => {
      if (!el) return;
      el.innerHTML = `
        <span class="logo-mark">${ayar.logoHarf || "L"}</span>
        <span class="logo-text">${ayar.markaAdi || "LİNEA"} <span>${ayar.markaAltYazi || "MOBİLYA"}</span></span>
      `;
    };

    const renderLogo = (el) => {
      if (!el) return;
      const url = (ayar.logoResmi || "").trim();
      if (url !== "") {
        const widthStyle = ayar.logoGenislik ? `style="width:${ayar.logoGenislik};max-width:180px;"` : "";
        el.innerHTML = `<img src="${url}" alt="${ayar.markaAdi} ${ayar.markaAltYazi}" class="logo-img" ${widthStyle} />`;
        const img = el.querySelector("img");
        if (img) {
          img.addEventListener("error", () => renderTextLogo(el), { once: true });
        }
      } else {
        renderTextLogo(el);
      }
    };
    renderLogo(document.getElementById("site-logo-header"));
    renderLogo(document.getElementById("site-logo-footer"));

    // Hero arka plan resmi
    const heroEl = document.querySelector(".hero");
    if (heroEl && ayar.heroArkaPlan) {
      heroEl.style.backgroundImage = `url("${ayar.heroArkaPlan}")`;
    }

    // Hakkımızda görseli
    const aboutImg = document.getElementById("about-img");
    if (aboutImg && ayar.hakkimizdaGorseli) {
      aboutImg.src = ayar.hakkimizdaGorseli;
    }

    // İletişim bilgileri
    const addressEl = document.getElementById("contact-address");
    const phoneEl = document.getElementById("contact-phone");
    const emailEl = document.getElementById("contact-email");
    const hoursEl = document.getElementById("contact-hours");

    if (addressEl && ayar.adres) addressEl.textContent = ayar.adres;
    if (phoneEl && ayar.telefonGosterim) {
      phoneEl.textContent = ayar.telefonGosterim;
      if (ayar.telefonLink) phoneEl.href = ayar.telefonLink;
    }
    if (emailEl && ayar.eposta) {
      emailEl.textContent = ayar.eposta;
      emailEl.href = `mailto:${ayar.eposta}`;
    }
    if (hoursEl && ayar.calismaSaatleri) hoursEl.textContent = ayar.calismaSaatleri;

    // Ürün kartlarını ayarlar.js'den dinamik oluştur
    const productGrid = document.getElementById("product-grid");
    if (productGrid && Array.isArray(ayar.urunler) && ayar.urunler.length > 0) {
      productGrid.innerHTML = ayar.urunler.map((u) => `
        <article class="product-card" data-category="${u.kategori}"
          data-title="${u.baslik}"
          data-category-label="${u.kategoriEtiketi}"
          data-material="${u.malzeme}"
          data-dimensions="${u.olcu}"
          data-leadtime="${u.sure}"
          data-img="${u.resim}"
          data-desc="${u.aciklama}">
          <div class="product-img-wrap">
            <img src="${u.resim}" alt="${u.baslik}" loading="lazy" />
            <span class="product-chip">${u.kategoriEtiketi}</span>
          </div>
          <div class="product-info">
            <h3>${u.baslik}</h3>
            <p>${u.kisaBilgi}</p>
            <button class="btn-link open-modal-btn">Detayları İncele →</button>
          </div>
        </article>
      `).join("");
    }
  }

  // 2) Genel etkileşimler
  const header = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      productCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Ürün detay modalı
  const modal = document.getElementById("product-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalMaterial = document.getElementById("modal-material");
  const modalDimensions = document.getElementById("modal-dimensions");
  const modalLeadtime = document.getElementById("modal-leadtime");
  const modalQuoteBtn = document.getElementById("modal-quote-btn");
  const messageInput = document.getElementById("message");

  let selectedProductTitle = "";

  const openModal = (card) => {
    selectedProductTitle = card.dataset.title;
    modalImg.src = card.dataset.img;
    modalImg.alt = card.dataset.title;
    modalCategory.textContent = card.dataset.categoryLabel;
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;
    modalMaterial.textContent = card.dataset.material;
    modalDimensions.textContent = card.dataset.dimensions;
    modalLeadtime.textContent = card.dataset.leadtime;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  productCards.forEach((card) => {
    const btn = card.querySelector(".open-modal-btn");
    if (btn) {
      btn.addEventListener("click", () => openModal(card));
    }
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  modalQuoteBtn.addEventListener("click", () => {
    closeModal();
    if (messageInput && selectedProductTitle) {
      messageInput.value = `Merhaba, "${selectedProductTitle}" ürünü için özel ölçü / toptan fiyat teklifi almak istiyorum.`;
    }
    document.getElementById("iletisim").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("name").focus(), 500);
  });

  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !phone || !message) {
      formStatus.style.color = "#b42318";
      formStatus.textContent = "Lütfen zorunlu alanları doldurunuz.";
      return;
    }

    formStatus.style.color = "#1f6f43";
    formStatus.textContent = `Teşekkürler ${name}! Talebiniz alındı (Demo modunda çalışıyor; gerçek e-posta gönderimi için Formspree veya Google Apps Script bağlayabilirsiniz).`;
    form.reset();
  });
});
