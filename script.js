// Trek With Neeraj — update the business WhatsApp number below before launch.
const WHATSAPP_NUMBER = "919711329375"; // India country code + business WhatsApp number.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.textContent = "☰";
}));

const cards = [...document.querySelectorAll(".trek-card")];
const chips = [...document.querySelectorAll(".filter-chip")];
function filterTreks(level = "all", season = "all") {
  cards.forEach(card => {
    const levelMatch = level === "all" || card.dataset.level === level;
    const seasonMatch = season === "all" || card.dataset.season.split(" ").includes(season);
    card.hidden = !(levelMatch && seasonMatch);
  });
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.filter === level));
}
chips.forEach(chip => chip.addEventListener("click", () => filterTreks(chip.dataset.filter, "all")));
document.querySelector("#searchButton")?.addEventListener("click", () => {
  filterTreks(document.querySelector("#searchType").value, document.querySelector("#searchSeason").value);
  document.querySelector("#treks").scrollIntoView({behavior:"smooth"});
});
document.querySelector("#enquiryForm")?.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Trek With Neeraj! I'd like to enquire about a trek.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Interested in: ${data.get("trek")}`,
    `Group size: ${data.get("group")}`,
    `Message: ${data.get("message") || "Not specified"}`
  ].join("\n");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
const float = document.querySelector("#whatsappFloat");
if (float) float.href = WHATSAPP_NUMBER.includes("X") ? "#contact" : `https://wa.me/${WHATSAPP_NUMBER}`;
document.querySelector("#year").textContent = new Date().getFullYear();
