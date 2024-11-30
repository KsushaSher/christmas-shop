window.onload = function () {
  console.log("h");

  addButtonsClickHandler();
};

const addButtonsClickHandler = () => {
  document.querySelector(".gifts__buttons").addEventListener("click", (e) => {
    if (e.target.classList.contains("content_button")) {
      let clickedButton = e.target;
      removeSelectedButtons();
      selectClickedButton(clickedButton);
      if (clickedButton.innerText === "ALL") {
        showAllCards();
      } else {
        filterCardBySelectedButton(clickedButton.innerText);
      }
    }
  });
};

const removeSelectedButtons = () => {
  let buttons = document.querySelectorAll(".gifts__buttons .content_button");
  buttons.forEach((button) => {
    button.classList.remove("button-selected");
  });
};
const selectClickedButton = (clickedButton) => {
  clickedButton.classList.add("button-selected");
};
const showAllCards = () => {
  let cards = document.querySelectorAll(".gifts__cards .card");
  cards.forEach((card) => {
    card.classList.remove("hidden");
  });
};
const filterCardBySelectedButton = (selectedButton) => {
  let cards = document.querySelectorAll(".gifts__cards .card");
  let selectedButtonShort = selectedButton.slice(4).toLowerCase();
  cards.forEach((card) => {
    card.classList.add("hidden");
    if (card.classList.contains(selectedButtonShort)) {
      card.classList.remove("hidden");
    }
  });
};
