const arrowUp = document.querySelector(".arrow-up-button");

const moveToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  arrowUp.classList.remove("active-arrow-up");
};

const addButton = () => {
  if (window.scrollY > 300) {
    arrowUp.classList.add("active-arrow-up");
    arrowUp.removeEventListener("click", moveToTop);
    arrowUp.addEventListener("click", moveToTop);
  } else {
    arrowUp.classList.remove("active-arrow-up");
    arrowUp.removeEventListener("click", moveToTop);
  }
};

window.addEventListener("scroll", addButton);
