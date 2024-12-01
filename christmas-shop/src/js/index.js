import { addButtonsClickHandler } from "./addButtonsClickHandler";
import { renderCards } from "./renderCards";
import { data } from "./data.js";

window.onload = function () {
  renderCards(data, true);
  addButtonsClickHandler();
};
