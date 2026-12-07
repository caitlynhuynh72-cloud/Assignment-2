// Homepage 


//Light and Dark theme button

const themeBtn = document.querySelector("#themeBtn");
if (themeBtn) {
themeBtn.addEventListener("click", () => {
const root = document.documentElement;
const goDark = root.getAttribute("data-bs-theme") !== "dark";
root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
themeBtn.setAttribute("aria-pressed", goDark);
});

}

// Hide/show message button

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

if (note && noteBtn) {
noteBtn.addEventListener("click", () => {
const isHidden = note.classList.toggle("d-none");
noteBtn.textContent = isHidden ? "Show note" : "Hide note";
noteBtn.setAttribute("aria-expanded", !isHidden);
});
}

// Card counter
const savedIds = [];
const cardList = document.querySelector("#cardList");

if (cardList) {
const savedCount = document.querySelector("#savedCount");


function TimeRangesLabel(hours) {
  return `${hours} hrs`;
}

// Open / Close status

// For the time set for each event
function toMinutes(timeStr) {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours * 60 + minutes;
}

// Open and closed status based on the schedule of hours set in data.js
function getEventStatus(hoursSchedule) {
  if (!hoursSchedule) return {text: "Closed", isOpen: false};

   const now = new Date();
  const torontoTime = new Date(now.toLocaleString("en-US", { timeZone: "America/Toronto" }));
  const day = torontoTime.getDay();
  const currentMinutes = torontoTime.getHours() * 60 + torontoTime.getMinutes();

  const today = hoursSchedule[day];
  if (!today) return { text: "Closed", isOpen: false };

  const openMin = toMinutes(today.open);
  const closeMin = toMinutes(today.close);

  if (currentMinutes >= openMin && currentMinutes < closeMin) {
    return { text: "Open now", isOpen: true };
  }

  return { text: "Closed", isOpen: false };
}

// Cards
function cardHTML(t) {
        const isSaved = savedIds.includes(t.id);
        const status = getEventStatus(t.hours);
        const badgeClass = status.isOpen ? "bg-success" : "bg-danger";

 return `
    <div class="col-12 col-md-6 col-lg-4">
    <div class="card h-100">
        <div class="card-body d-flex flex-column">
        <img src="${t.Image || "default.jpg"}" class="card-img-top" alt="${t.title}" style="width: 100%; object-fit: cover">
            <h5 class="card-title">${t.title}</h5>
            <p>${t.category} · ${TimeRangesLabel(t.TimeRanges)}</p>
            <p class="card-text">${t.Description}</p>
            <span class="badge ${badgeClass} mb-2">${status.text}</span>
            <button type="button" class="btn-solid theme-primary mt-auto save-btn ${isSaved ? "is-saved" :""}"
            data-id="${t.id}" aria-pressed="${isSaved}"> ${isSaved ? "Saved" : "Save"} </button>
    </div>
    </div>
    </div>`;
    }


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

}

            // DETAILS PAGE 


// CONTACT PAGE
const form = document.querySelector("#contactForm");
if (form) {

// field must be filled in otherwirse show invalid message 
function showError(input, message) {
input.classList.add("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = message;
}
function clearError(input) {
input.classList.remove("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Field must be filled out otherwise show invalid message
function checkField(input) {
clearError(input);
if (input.validity.valueMissing) {
showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
return false;
}
if (input.validity.typeMismatch) {
showError(input, "Enter a valid email address.");
return false;
}
if (input.validity.tooShort) {
showError(input, `Please write at least ${input.minLength} characters.`);
return false;
}
return true;
}
form.addEventListener("submit", event => {
event.preventDefault();
let allGood = true;
form.querySelectorAll("[required]").forEach(field => {
if (!checkField(field)) allGood = false;
});
if (!allGood) {
form.querySelector(".is-invalid").focus();
return;
}

// Shown message after submitting, with the use of the filled in first name 
const firstName = document.querySelector("#firstName");
const confirmBox = document.querySelector("#confirmBox");
confirmBox.textContent = `Thanks, ${firstName.value}! We will reply soon.`;
confirmBox.classList.remove("d-none");

form.reset();

});

form.addEventListener("input", event => {
  if (event.target.classList.contains("is-invalid")) {
checkField(event.target);
}
  });

  //Word counter for message field
  const messageInput = document.querySelector("#message");
  const wordCount = document.querySelector("#wordCount");

  if (messageInput && wordCount) {
  messageInput.addEventListener("input", () => {
    const text = messageInput.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;
    wordCount.textContent = `${words} ${words === 1 ? "word" : "words"}`;
  });
}

form.reset();
if (wordCount) wordCount.textContent = "0 words";

}