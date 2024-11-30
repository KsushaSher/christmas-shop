import { addButtonsClickHandler } from "./addButtonsClickHandler";
import { renderCards } from "./renderCards";
import { data } from "./data";

window.onload = function () {
  addButtonsClickHandler();
  renderCards();
};
