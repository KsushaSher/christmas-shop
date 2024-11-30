export class Cards {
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

    card.className = "card";
    card.setAttribute("data-id", this.id);

    this.urlToImage && (template += `<div class=${img.this.category}></div>`);
  }
}
