// VERA Communications - main script
// services come from js/data.js

const serviceGrid = document.querySelector("#serviceGrid");
const savedCount = document.querySelector("#savedCount");
const themeToggle = document.querySelector("#themeToggle");
const readMoreBtn = document.querySelector("#readMoreBtn");
const contactForm = document.querySelector("#contactForm");
const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");
const savedList = document.querySelector("#savedList");

const SAVED_KEY = "vera-saved";
const THEME_KEY = "vera-theme";

// reads a value from localStorage, falls back if storage is blocked
function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch (error) {
    return fallback;
  }
}

// saves a value to localStorage when it is available
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // storage not available, the page still works without it
  }
}

let savedIds = readStorage(SAVED_KEY, []);

// turns a number like 2400 into "$2,400"
function formatPrice(amount) {
  return "$" + amount.toLocaleString("en-CA");
}

// builds the HTML for one service card
function createCard(service) {
  const number = String(service.id).padStart(2, "0");
  const accent = "accent-" + service.category.toLowerCase();

  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card service-card h-100">
        <div class="service-visual ${accent}">
          <img class="service-img" src="${service.image}" alt="${service.alt}" loading="lazy">
          <span class="service-number">${number}</span>
          <span class="service-tagline">${service.tagline}</span>
        </div>
        <div class="card-body service-body">
          <p class="service-category">${service.category}</p>
          <h3 class="service-title">${service.title}</h3>
          <p class="service-text">${service.description}</p>
          <p class="service-price">From ${formatPrice(service.price)} <span>CAD · starting rate</span></p>
          <div class="service-actions">
            <a class="btn-solid theme-primary btn-sm" href="detail.html">
              Details<span class="visually-hidden"> about ${service.title}</span>
            </a>
            <button type="button" class="btn-outline theme-primary btn-sm save-btn" data-id="${service.id}" aria-pressed="false">
              <span class="save-label">Save</span><span class="visually-hidden"> ${service.title}</span>
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

// puts the cards on the page
function renderServices(list) {
  serviceGrid.innerHTML = list.map(createCard).join("");
  updateSaveButtons();
}

// updates the navbar badge with the number of saved services
function updateSavedCount() {
  if (savedCount) {
    savedCount.textContent = savedIds.length;
  }
}

// gives every save button the right text and style
function updateSaveButtons() {
  const buttons = document.querySelectorAll(".save-btn");

  buttons.forEach(function (button) {
    const isSaved = savedIds.includes(Number(button.dataset.id));
    button.setAttribute("aria-pressed", isSaved);
    button.classList.toggle("is-saved", isSaved);
    button.querySelector(".save-label").textContent = isSaved ? "Saved" : "Save";
  });
}

// adds or removes one service from the saved list
function toggleSaved(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(function (savedId) {
      return savedId !== id;
    });
  } else {
    savedIds.push(id);
  }

  writeStorage(SAVED_KEY, savedIds);
  updateSaveButtons();
  updateSavedCount();
}

// shows only the services in the chosen category
function filterServices(category) {
  const list = category === "All"
    ? services
    : services.filter(function (service) {
      return service.category === category;
    });

  renderServices(list);

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.filter === category);
  });

  const status = document.querySelector("#filterStatus");
  status.textContent = "Showing " + list.length + " services";
}

// switches between light and dark mode
function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-bs-theme", theme);

  if (themeToggle) {
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
    themeToggle.setAttribute("aria-pressed", isDark);
  }
}

if (serviceGrid) {
  renderServices(services);

  // one listener on the grid handles every save button
  serviceGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".save-btn");

    if (button) {
      toggleSaved(Number(button.dataset.id));
    }
  });

  document.querySelectorAll(".filter-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      filterServices(button.dataset.filter);
    });
  });
}

// shows or hides the extra overview text on the detail page
function toggleReadMore() {
  const moreText = document.querySelector("#overviewMore");
  const isOpen = readMoreBtn.getAttribute("aria-expanded") === "true";

  moreText.hidden = isOpen;
  readMoreBtn.setAttribute("aria-expanded", !isOpen);
  readMoreBtn.textContent = isOpen ? "Read more" : "Show less";
}

if (readMoreBtn) {
  readMoreBtn.addEventListener("click", toggleReadMore);
}

// updates the live character counter under the message box
function updateCharCount() {
  const max = messageInput.getAttribute("maxlength");
  charCount.textContent = messageInput.value.length + " / " + max;
}

// lists the saved services on the contact page
function renderSavedList() {
  const savedServices = services.filter(function (service) {
    return savedIds.includes(service.id);
  });

  document.querySelector("#savedTotal").textContent = savedServices.length;

  if (savedServices.length === 0) {
    savedList.innerHTML = '<li class="saved-empty">No saved services yet. Use the Save button on the home page.</li>';
    return;
  }

  savedList.innerHTML = savedServices.map(function (service) {
    return `<li>${service.title} <span>From ${formatPrice(service.price)}</span></li>`;
  }).join("");
}

// checks the form and shows a message instead of sending it anywhere
function handleSubmit(event) {
  event.preventDefault();
  const formMessage = document.querySelector("#formMessage");

  if (!contactForm.checkValidity()) {
    const firstInvalid = contactForm.querySelector(":invalid");
    formMessage.textContent = "Please fill in every required field before sending.";
    formMessage.className = "form-message is-error";
    firstInvalid.focus();
    return;
  }

  const firstName = document.querySelector("#firstName").value.trim();
  formMessage.textContent = "Thanks, " + firstName + "! Your message is on its way. We'll reply within two business days.";
  formMessage.className = "form-message is-success";
  contactForm.reset();
  updateCharCount();
}

if (contactForm) {
  messageInput.addEventListener("input", updateCharCount);
  contactForm.addEventListener("submit", handleSubmit);
}

if (savedList) {
  renderSavedList();
}

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-bs-theme");
    const next = current === "dark" ? "light" : "dark";
    setTheme(next);
    writeStorage(THEME_KEY, next);
  });
}

setTheme(readStorage(THEME_KEY, "light"));
updateSavedCount();
