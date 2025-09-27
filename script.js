const button = document.getElementById("submit-button");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const showError = (id, message) => {
  document.getElementById(`${id}-error`).textContent = message;
}

const clearError = (id) => {
  document.getElementById(`${id}-error`).textContent = ""
}

const submitForm = (e) => {
  const fullName = document.getElementById("full-name").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  e.preventDefault();
  let valid = true;

  if (!fullName) {
    showError("full-name", "Full Name is required.");
    valid = false;
  } else {
    clearError("full-name");
  }
  if (!emailPattern.test(email)) {
    showError("email", "Please enter a valid email address.");
    valid = false;
  } else {
    clearError("email");
  }
  if (!subject) {
    showError("subject", "Subject is required.");
    valid = false;
  } else {
    clearError("subject");
  }
  if (!message) {
    showError("message", "Message is required.");
    valid = false;
  } else {
    clearError("message");
  }
  
  if (valid) {
    alert("Thank you for contacting us!");
    document.getElementById("full-name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("message").value = "";
  }
};

button.addEventListener("click", submitForm);
