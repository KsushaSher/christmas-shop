export const addButtonsClickHandler = () => {
  document.querySelector(".gifts__buttons").addEventListener("click", (e) => {
    if (e.target.classList.contains("content_button")) {
      let clickedButton = e.target;
      removeClassSelectedButton();
      selectClickedButton(clickedButton);
      if (clickedButton.innerText === "ALL") {
        showAllCards();
      } else {
        filterCardBySelectedButton(clickedButton.innerText);
      }
    }
  });
};
const removeClassSelectedButton = () => {
  let buttons = document.querySelectorAll(".gifts__buttons .content_button");
  buttons.forEach((button) => {
    button.classList.remove("button-selected");
  });
};
const selectClickedButton = (clickedButton) => {
  clickedButton.classList.add("button-selected");
};
const showAllCards = () => {
  // let cards = document.querySelectorAll(".gifts__cards .card");
  // cards.forEach((card) => {
  //   card.classList.remove("hidden");
  // });
  generateCards(data).forEach((card) => {
    cardsWrapper.append(card.generateCard());
  });
};
const filterCardBySelectedButton = (selectedButton) => {
  let cards = document.querySelectorAll(".gifts__cards .card");
  cards.forEach((card) => {
    card.classList.add("hidden");
    let text = card.querySelector(".description-text").innerText.toUpperCase();
    console.log(text);
    if (text === selectedButton.toUpperCase()) {
      card.classList.remove("hidden");
    }
  });

  /* 
   const filteredArray = data.filter(byWork)
    generateCards(filteredArray).forEach((card) => {
    cardsWrapper.append(card.generateCard());
  });
  */
};
addButtonsClickHandler();
