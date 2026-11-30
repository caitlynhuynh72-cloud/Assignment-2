

const form = document.querySelector("#contactForm");

function showError(input, message) {
input.classList.add("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = message;
}
function clearError(input) {
input.classList.remove("is-invalid");
document.querySelector(`#${input.id}Feedback`).textContent = "";
}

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