const pages = document.querySelectorAll(".book-page");
const pageNumber = document.getElementById("pageNumber");

let currentPage = 0;

pages.forEach((page, index) => {
    page.style.zIndex = pages.length - index;
});

function nextPage() {
    if (currentPage < pages.length) {
        pages[currentPage].style.transform = "rotateY(-180deg)";
        pages[currentPage].style.zIndex = currentPage + 1;
        currentPage++;
        updatePage();
    }
}

function prevPage() {
    if (currentPage > 0) {
        currentPage--;
        pages[currentPage].style.transform = "rotateY(0deg)";
        pages[currentPage].style.zIndex = pages.length - currentPage;
        updatePage();
    }
}

function updatePage() {
    let number = Math.min(currentPage + 1, pages.length);
    pageNumber.textContent =
        String(number).padStart(2, "0") + " / 06";
}
function toggleMusic(number) {
    const audios = [1, 2, 3];

    const selectedAudio = document.getElementById("audio" + number);
    const selectedVinyl = document.getElementById("vinyl" + number);

    if (selectedAudio.paused) {
        audios.forEach(id => {
            const audio = document.getElementById("audio" + id);
            const vinyl = document.getElementById("vinyl" + id);
            const button = document.getElementById("button" + id);

            audio.pause();
            vinyl.classList.remove("playing");
            button.textContent = "▶ PLAY";
        });

        selectedAudio.play();
        selectedVinyl.classList.add("playing");
        document.getElementById("button" + number).textContent = "Ⅱ PAUSE";

        selectedAudio.onended = () => {
            selectedVinyl.classList.remove("playing");
            document.getElementById("button" + number).textContent = "▶ PLAY";
        };
    } else {
        selectedAudio.pause();
        selectedVinyl.classList.remove("playing");
        document.getElementById("button" + number).textContent = "▶ PLAY";
    }
}

document.getElementById("messageForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("visitor").value;

    document.getElementById("formResponse").textContent =
        "Terima kasih, " + name + "! Pesanmu berhasil diisi.";

    this.reset();
});
