// VERA Communications - main script
// services come from js/data.js

const serviceGrid = document.querySelector("#serviceGrid");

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
              Save<span class="visually-hidden"> ${service.title}</span>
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
}

if (serviceGrid) {
  renderServices(services);
}
