const gift = document.getElementById("gift");
const lid = document.getElementById("giftTop");
const note1 = document.getElementById("note1");
const note2 = document.getElementById("note2");

gift.addEventListener("click", () => {

    // Prevent opening again
    gift.style.pointerEvents = "none";

    // Open the lid
    lid.classList.add("open");

    // Show the first note
    setTimeout(() => {
        note1.classList.add("show");
    }, 500);

});

note1.addEventListener("click", () => {

    // Hide first note
    note1.classList.remove("show");

    // Show second note
    setTimeout(() => {
        note2.classList.add("show");
    }, 400);

});