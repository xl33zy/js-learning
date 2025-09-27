function updateClock() {
  const now = new Date();
  let hours = now.getHours().toString().padStart(2, 0);
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = hours.toString().padStart(2, 0);
  const minues = now.getMinutes().toString().padStart(2, 0);
  const seconds = now.getSeconds().toString().padStart(2, 0);
  const timeString = `${hours}:${minues}:${seconds} ${meridiem}`;
  document.getElementById("clock").textContent = timeString;
  setTimeout(updateClock, 1000);
}

updateClock();
setInterval(updateClock, 1000);
