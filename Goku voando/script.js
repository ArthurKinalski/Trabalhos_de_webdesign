const div = document.querySelector("div");

document.addEventListener("mousemove", (ev) => {
    div.style.setProperty('--mouse-x', ev.x + 'px');
    div.style.setProperty('--mouse-y', ev.y + 'px');
});