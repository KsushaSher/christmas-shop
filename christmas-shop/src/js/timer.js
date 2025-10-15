const days_root = document.querySelector(".timer-days");
const hours_root = document.querySelector(".timer-hours");
const minutes_root = document.querySelector(".timer-minutes");
const seconds_root = document.querySelector(".timer-seconds");

export function getTimeToNewYear() {
  const belarusTime = new Date();
  const newYear = new Date(Date.UTC(2025, 11, 31, 21, 0, 0));
  const diff = newYear - belarusTime;

  const days = Math.floor(diff / 1000 / 60 / 60 / 24);
  const hours = Math.floor((diff / 1000 / 60 / 60) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (days_root) {
    days_root.innerHTML = days.toString().padStart(2, "0");
    hours_root.innerHTML = hours.toString().padStart(2, "0");
    minutes_root.innerHTML = minutes.toString().padStart(2, "0");
    seconds_root.innerHTML = seconds.toString().padStart(2, "0");
  }
}

setInterval(getTimeToNewYear, 1000);
