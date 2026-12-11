let progress = 0;

const percentage = document.getElementById("percentage");
const bar = document.getElementById("progress");
const button = document.getElementById("enterButton");

const loading = setInterval(() => {
    progress++;

    percentage.textContent = progress + "%";
    bar.style.width = progress + "%";

    if (progress >= 100) {
        clearInterval(loading);
        button.classList.add("show");
    }
}, 40);

function enterWebsite() {
    window.location.href = "home/home.html";
}
