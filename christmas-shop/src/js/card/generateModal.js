export const generateModal = ({ id, name, description, category, superpowers }) => {
  let template = "";
  const modal = document.createElement("section");
  modal.className = "background-modal";
  modal.setAttribute("data-id", id);
  const classByCategory = {
    ["For Work"]: {
      img: "image_gift-for-work",
      text: "category-work",
    },
    ["For Health"]: {
      img: "image_gift-for-health",
      text: "category-health",
    },
    ["For Harmony"]: {
      img: "image_gift-for-harmony",
      text: "category-harmony",
    },
  };

  template += `<div class="background-modal}">`;
  template += `<div class="modal">`;

  template += `<div class="button-close">`;
  template += `<div class="button-close-cross">`;
  template += `</div>`;
  template += `</div>`;

  if (category && classByCategory[category]) {
    template += `<div class="${classByCategory[category].img}"></div>`;
  }

  template += `<div class="card-modal-description">`;
  if (category && classByCategory[category]) {
    template += `<h4 class="card-categories ${classByCategory[category].text}">${category}</h4>`;
  }
  name && (template += `<h3 class="card-name">${name}</h3>`);
  description && (template += `<p class="card-description-text">${description}</p>`);
  template += `<h4 class="superpower-title">Adds superpowers to:</h4>`;

  name &&
    (template += `<div class="superpower-section">
  <div class="superpower-name">Live</div>
  <div class="superpower-amount">${superpowers.live}</div>
  <div class="superpower-snowflakes">
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Create</div>
  <div class="superpower-amount">${superpowers.create}</div>
  <div class="superpower-snowflakes">
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Love</div>
  <div class="superpower-amount">${superpowers.love}</div>
  <div class="superpower-snowflakes">
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  </div>
  </div>

  <div class="superpower-section">
  <div class="superpower-name">Dream</div>
  <div class="superpower-amount">${superpowers.dream}</div>
  <div class="superpower-snowflakes">
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  <div class="snowflake"></div>
  </div>
  </div>`);

  template += `</div>`;
  template += `</div>`;
  template += `</div>`;

  modal.innerHTML = template;
  return modal;
};
