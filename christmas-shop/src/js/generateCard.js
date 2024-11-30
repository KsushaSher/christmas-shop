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
//         text: "text-work",
//       },
//       ["For Health"]: {
//         img: "image_gift-for-health",
//         text: "text-health",
//       },
//       ["For Harmony"]: {
//         img: "image_gift-for-harmony",
//         text: "text-harmony",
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
//         template += `<h4 class="description-text ${currentCategory[this.category].text}">${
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
  let currentCategory = {
    ["For Work"]: {
      img: "image_gift-for-work",
      text: "text-work",
    },
    ["For Health"]: {
      img: "image_gift-for-health",
      text: "text-health",
    },
    ["For Harmony"]: {
      img: "image_gift-for-harmony",
      text: "text-harmony",
    },
  };

  card.className = "card";
  card.setAttribute("data-id", id);

  if (category && currentCategory[category]) {
    template += `<div class="${currentCategory[category].img}"></div>`;
  }
  if (category || name) {
    template += `<div class="card-description">`;

    if (category && currentCategory[category]) {
      template += `<h4 class="description-text ${currentCategory[category].text}">${category}</h4>`;
    }

    name && (template += `<h3>${name}</h3>`);

    template += `</div>`;
  }

  card.innerHTML = template;
  return card;
};
