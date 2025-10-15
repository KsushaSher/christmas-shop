import { addButtonsClickHandler } from "./addButtonsClickHandler";
import { renderCards } from "./renderCards";
import { data } from "./data.js";
import "./addBurgerMenu.js";
import "./timer.js";
import "./slider.js";
import "./scrollTop.js";
import "../css/style.scss";

window.onload = function () {
  renderCards(data, true);
  addButtonsClickHandler();
};
