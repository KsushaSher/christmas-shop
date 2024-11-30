import { data } from "./data.js";

export const renderCards = () => {
  if (data) {
    renderCardsToDom();
  }
};

const renderCardsToDom = () => {
  let cardsWrapper = document.querySelector(".gifts__cards");
  cardsWrapper.innerHTML = "";
};

renderCards();
