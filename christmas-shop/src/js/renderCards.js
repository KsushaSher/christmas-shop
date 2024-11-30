import { data } from "./data.js";
import { Card } from "./Card.js";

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

const generateCards = (data) => {
  let cards = [];
  data.forEach((card) => {
    cards.push(new Card(card));
  });
  return cards;
};
