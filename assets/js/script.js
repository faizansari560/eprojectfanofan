var swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// Feedback/testimonial carousel
var feedbackSwiper = new Swiper(".feedbackSwiper", {
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  slidesPerView: 3,
  spaceBetween: 20,
  pagination: {
    el: ".feedback-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".feedback-next",
    prevEl: ".feedback-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    600: { slidesPerView: 2 },
    992: { slidesPerView: 3 }
  }
});

const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".product-card");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {

    // active state
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.getAttribute("data-filter");

    cards.forEach(card => {

      // show all
      if (filter === "all") {
        card.style.display = "block";
        return;
      }

      // match class name
      if (card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });

  });
});


// Navbar dropdown behavior
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
dropdownToggles.forEach(toggle => {
  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    const parent = toggle.parentElement;
    const isOpen = parent.classList.contains('open');

    // close other dropdowns
    document.querySelectorAll('.has-dropdown.open').forEach(el => {
      el.classList.remove('open');
      const t = el.querySelector('.dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      parent.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    } else {
      parent.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.has-dropdown')) {
    document.querySelectorAll('.has-dropdown.open').forEach(el => {
      el.classList.remove('open');
      const t = el.querySelector('.dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    });
  }
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.has-dropdown.open').forEach(el => el.classList.remove('open'));
  }
});

// // Wire dropdown links to product filters and scroll to section
// const dropdownLinks = document.querySelectorAll('.dropdown a[data-filter]');
// dropdownLinks.forEach(link => {
//   link.addEventListener('click', (e) => {
//     e.preventDefault();
//     const filter = link.getAttribute('data-filter');

//     const productSection = document.querySelector('.product-section');
//     if (productSection) productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

//     const tab = document.querySelector(`.tab[data-filter="${filter}"]`);
//     if (tab) tab.click();
//     else {
//       const allTab = document.querySelector('.tab[data-filter="all"]');
//       if (allTab) allTab.click();
//     }

//     // close dropdown
//     const parent = link.closest('.has-dropdown');
//     if (parent) {
//       parent.classList.remove('open');
//       const t = parent.querySelector('.dropdown-toggle');
//       if (t) t.setAttribute('aria-expanded', 'false');
//     }
//   });
// });

// Quick View modal
const quickModal = document.getElementById('quickModal');
const modalImg = quickModal && quickModal.querySelector('.modal-media img');
const modalTitle = quickModal && quickModal.querySelector('#quickModalTitle');
const modalDesc = quickModal && quickModal.querySelector('.modal-desc');
const modalPrice = quickModal && quickModal.querySelector('.modal-price');

function openQuickView(card) {
  if (!quickModal || !card) return;
  const img = card.dataset.img || card.querySelector('img')?.src || '';
  const title = card.dataset.title || card.querySelector('h3')?.innerText || '';
  const desc = card.dataset.desc || card.querySelector('.muted')?.innerText || '';
  const price = card.dataset.price || card.querySelector('.price')?.innerText || '';

  modalImg.src = img;
  modalImg.alt = title;
  modalTitle.innerText = title;
  modalDesc.innerText = desc;
  modalPrice.innerText = price;

  quickModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  if (!quickModal) return;
  quickModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// delegate quick view clicks
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action="quick-view"]');
  if (btn) {
    const card = btn.closest('.product-card');
    openQuickView(card);
    return;
  }

  if (e.target.matches('[data-action="close-modal"]') || e.target.closest('[data-action="close-modal"]')) {
    closeQuickView();
  }
});

// close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeQuickView();
});

  const stars = document.querySelectorAll('.rating span');
  stars.forEach((star, idx) => {
    star.addEventListener('click', () => {
      stars.forEach(s => s.classList.remove('active'));
      for (let i = 0; i <= idx; i++) {
        stars[i].classList.add('active');
      }
    });
  });
