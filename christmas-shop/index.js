window.onload = function () {
  console.log("h");

  addButtonsClickHandler();
};

const addButtonsClickHandler = () => {
  document.querySelector(".gifts__buttons").addEventListener("click", (e) => {
    if (e.target.classList.contains("gifts__content_button")) {
      //   let clickedButton = e.target;
      removeSelectedButtons();
    }
  });
};

const removeSelectedButtons = () => {
  let buttons = document.querySelectorAll(".gifts__buttons .gifts__content_button");
  //   console.log(buttons);
  buttons.forEach((button) => {
    button.classList.remove("tag_selected");
  });
};
