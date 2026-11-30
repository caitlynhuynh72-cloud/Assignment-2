// Homepage 


//Light and Dark theme button

const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
const root = document.documentElement;
const goDark = root.getAttribute("data-bs-theme") !== "dark";
root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
themeBtn.setAttribute("aria-pressed", goDark);
});

// Card counter
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

// Cards
function cardHTML(t) {
    // For accurate number count, saves when clicking different categories
    const isSaved = savedIds.includes(t.id);
return `
<div class="col-12 md:col-6 lg:col-4">
<div class="card h-100">
<div class="card-body d-flex flex-column">
<h3 class="card-title">${t.title}</h3>
<p>${t.category} · ${TimeRangesLabel(t.TimeRanges)}</p>


 <button type="button" class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}" 
        data-id="${t.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
    </div>
  </div>
</div>`;
}

// Number count, saves when clicking categories (Button type and below) //
const cardList = document.querySelector("#cardList"); //notes//


// Filter cards
let activeCategory = "All";
let query = "";

const count = document.querySelector("#count");

function renderEvents(list) {
if (list.length === 0) {
cardList.innerHTML = "<p>No events match your search.</p>";
} else {
cardList.innerHTML = list.map(cardHTML).join("");
}
count.textContent = `Showing ${list.length} of ${events.length} events`;
}

function update() {

const shown = events.filter(t =>
(activeCategory === "All" || t.category === activeCategory) &&
t.title.toLowerCase().includes(query)
);
renderEvents(shown);
}
update();
document.querySelectorAll(".filter-btn").forEach(btn => {
btn.addEventListener("click", () => {
activeCategory = btn.dataset.category;
document.querySelectorAll(".filter-btn").forEach(b => {
const isActive = b === btn;
b.classList.toggle("is-active", isActive);
b.setAttribute("aria-pressed", isActive);
});
update();
});
});

const searchBox = document.querySelector("#searchBox");
searchBox.addEventListener("input", event => {
query = event.target.value.toLowerCase();
update();
});

// save button turned to saved, number counts for each card saved //
cardList.addEventListener("click", event => {
const btn = event.target.closest(".save-btn");
if (!btn) return;
const id = Number(btn.dataset.id);
const isSaved = btn.classList.toggle("is-saved");
btn.textContent = isSaved ? "Saved" : "Save";
btn.setAttribute("aria-pressed", isSaved);
if (isSaved) {
savedIds.push(id);
} else {
savedIds.splice(savedIds.indexOf(id), 1);
}
savedCount.textContent = savedIds.length;
});

// the Console shows 3 1. filter returns a new array and does not change events. //
const walks = events.filter(t => t.category === "Walks");
const canoe = events.filter(t => t.title.toLowerCase().includes("canoe"));
console.log(walks.length, canoe.length);
