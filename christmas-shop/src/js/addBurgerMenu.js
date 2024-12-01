export const toggleClass = (element, className) => {
  const isActive = element.classList.contains(className);
  if (isActive) element.classList.remove(className);
  else element.classList.add(className);
};
const navMenu = document.querySelector(".navigation");
const burgerMenu = document.querySelector(".burger");
const navLinks = document.querySelectorAll(".nav_item");

burgerMenu.addEventListener("click", () => {
  toggleClass(navMenu, "active");
  toggleClass(burgerMenu, "active");
});

[...navLinks].forEach((i) => {
  i.addEventListener("click", () => {
    navMenu.classList.remove("active");
    burgerMenu.classList.remove("active");
  });
});
