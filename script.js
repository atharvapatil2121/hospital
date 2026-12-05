// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", () => nav.classList.remove("open"));

// Do not allow past dates
const dateInput = document.getElementById("date");
dateInput.min = new Date().toISOString().split("T")[0];

// "Book here" buttons fill the department and scroll to the form
const dept = document.getElementById("dept");
document.querySelectorAll("[data-dept]").forEach(btn => {
  btn.addEventListener("click", () => {
    dept.value = btn.dataset.dept;
    document.getElementById("appointment").scrollIntoView();
    document.getElementById("name").focus();
  });
});

// Form validation and confirmation
const form = document.getElementById("form");
const error = document.getElementById("error");
const success = document.getElementById("success");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (name.length < 2) return showError("Enter your full name.");
  if (!/^[6-9]\d{9}$/.test(phone)) return showError("Enter a valid 10-digit mobile number.");
  if (!dept.value) return showError("Choose a department.");
  if (!dateInput.value) return showError("Choose a preferred date.");

  error.textContent = "";
  success.hidden = false;
  success.textContent = `Thank you, ${name}. Your ${dept.value} appointment request for ${dateInput.value} is received. We will call ${phone} to confirm.`;
  form.reset();
});

function showError(msg) {
  error.textContent = msg;
  success.hidden = true;
}