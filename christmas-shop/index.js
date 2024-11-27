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
    }
  });
};

const removeSelectedButtons = () => {
  let buttons = document.querySelectorAll(".gifts__buttons .content_button");
  //   console.log(buttons);
  buttons.forEach((button) => {
    button.classList.remove("button-selected");
  });
};
const selectClickedButton = (clickedButton) => {
  clickedButton.classList.add("button-selected");
};
