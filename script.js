const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");

menuBtn.addEventListener("click", () => {
    sidebar.style.left = "0";
});

closeBtn.addEventListener("click", () => {
    sidebar.style.left = "-250px";
});