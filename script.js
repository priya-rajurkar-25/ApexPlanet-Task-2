// ---------------------- Contact Form Validation ----------------------
const form = document.getElementById("contactForm");
const error = document.getElementById("error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    error.textContent = "All fields are required.";
    error.style.color = "red";
    return;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    error.textContent = "Please enter a valid email address.";
    error.style.color = "red";
    return;
  }

  error.textContent = "Form submitted successfully!";
  error.style.color = "green";
  form.reset();
});

// ---------------------- To-Do List Logic ----------------------
const addBtn = document.getElementById("addTask");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  li.textContent = task;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => li.remove());

  li.appendChild(delBtn);
  list.appendChild(li);
  input.value = "";
});
