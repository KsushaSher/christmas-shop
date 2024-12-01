// import { data } from "./data";
// export class Card {
//   constructor({ id, name, description, category, superpowers }) {
//     this.id = id;
//     this.name = name;
//     this.description = description;
//     this.category = category;
//     this.superpowers = superpowers;
//   }
//   generateCard() {
//     let template = "";
//     let card = document.createElement("div");
//     let currentCategory = {
//       ["For Work"]: {
//         img: "image_gift-for-work",
//         text: "category-work",
//       },
//       ["For Health"]: {
//         img: "image_gift-for-health",
//         text: "category-health",
//       },
//       ["For Harmony"]: {
//         img: "image_gift-for-harmony",
//         text: "category-harmony",
//       },
//     };

//     card.className = "card";
//     card.setAttribute("data-id", this.id);

//     if (this.category && currentCategory[this.category]) {
//       template += `<div class="${currentCategory[this.category].img}"></div>`;
//     }
//     if (this.category || this.name) {
//       template += `<div class="card-description">`;

//       if (this.category && currentCategory[this.category]) {
//         template += `<h4 class="card-categories ${currentCategory[this.category].text}">${
//           this.category
//         }</h4>`;
//       }

//       this.name && (template += `<h3>${this.name}</h3>`);

//       template += `</div>`;
//     }

//     card.innerHTML = template;
//     return card;
//   }
// }
export const generateCard = ({ id, name, description, category, superpowers }) => {
  let template = "";
  let card = document.createElement("div");
  let classByCategory = {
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

  card.className = "card";
  card.setAttribute("data-id", id);

  if (category && classByCategory[category]) {
    template += `<div class="${classByCategory[category].img}"></div>`;
  }
  if (category || name) {
    template += `<div class="card-description">`;

    if (category && classByCategory[category]) {
      template += `<h4 class="card-categories ${classByCategory[category].text}">${category}</h4>`;
    }

    name && (template += `<h3 class="card-name">${name}</h3>`);

    template += `</div>`;
  }

  card.innerHTML = template;
  return card;
};
