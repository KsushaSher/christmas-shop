export class Card {
  constructor({ id, name, description, category, superpowers }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.category = category;
    this.superpowers = superpowers;
  }
  generateCard() {
    let template = "";
    let card = document.createElement("div");
    let img = {
      ["For Work"]: "image_gift-for-work",
      ["For Health"]: "image_gift-for-health",
      ["For Harmony"]: "image_gift-for-harmony",
    };
    let currentСategory = {
      ["For Work"]: {
        img: "image_gift-for-work",
        categoryText: "text-work",
      },
      ["For Health"]: {
        img: "image_gift-for-health",
        categoryText: "text-health",
      },
      ["For Harmony"]: {
        img: "image_gift-for-harmony",
        text: "text-harmony",
      },
    };

    card.className = "card";
    card.setAttribute("data-id", this.id);

    this.urlToImage && (template += `<div class=${currentСategory.this.category.img}></div>`);
    if (this.category || this.name) {
      template += `<div class="card-description">`;

      this.category &&
        (template += `<h4 class="${currentСategory.this.category.text}">${this.category}</h4>`);

      this.name && (template += `<h3>${this.name}r</h3>`);

      template += `</div>`;
    }

    card.innerHTML = template;
    return card;
  }
}
