import { data } from "./data.js";
import { generateCard } from "./generateCard.js";

export const renderCards = () => {
  if (Array.isArray(data) && data.length > 0) {
    renderCardsToDom();
  }
};

const renderCardsToDom = () => {
  let cardsWrapper = getCardWrapper();
  const cards = data.map(generateCard);
  cards.forEach((card) => {
    cardsWrapper.append(card);
  });
};

const getCardWrapper = () => {
  const cardContainer = document.querySelector(".gifts__cards");
  cardContainer.innerHTML = "";
  return cardContainer;
};

renderCards();
