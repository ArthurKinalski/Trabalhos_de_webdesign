const drawer = document.querySelector("aside");
const button = document.querySelector("button");

button.addEventListener("click", () => {
  drawer.classList.toggle("drawerOn");
}); 