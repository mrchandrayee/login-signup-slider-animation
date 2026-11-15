const authContainer = document.querySelector("#authContainer");
const modeButtons = document.querySelectorAll("[data-mode]");
const signInForm = document.querySelector("#signInForm");
const signUpForm = document.querySelector("#signUpForm");
const toast = document.querySelector("#toast");
let toastTimer;

function setMode(mode) {
  const isSignUp = mode === "signup";
  authContainer.classList.toggle("right-panel-active", isSignUp);
  if (isSignUp) {
    window.setTimeout(() => signUpForm.elements.name.focus(), 300);
  } else {
    window.setTimeout(() => signInForm.elements.email.focus(), 300);
  }
}

modeButtons.forEach(button => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

function showFormMessage(form, message, success = false) {
  const output = form.querySelector(".form-message");
  output.textContent = message;
  output.classList.toggle("success", success);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 1600);
}

signInForm.addEventListener("submit", event => {
  event.preventDefault();
  const email = signInForm.elements.email.value.trim();
  const password = signInForm.elements.password.value;
  showFormMessage(signInForm, "");

  if (!email || !password) {
    showFormMessage(signInForm, "Please enter email and password.");
    return;
  }
  if (!validateEmail(email)) {
    showFormMessage(signInForm, "Please enter a valid email address.");
    return;
  }
  showFormMessage(signInForm, "Sign in form validated (demo).", true);
  showToast("Sign in demo submitted");
});

signUpForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = signUpForm.elements.name.value.trim();
  const email = signUpForm.elements.email.value.trim();
  const password = signUpForm.elements.password.value;
  showFormMessage(signUpForm, "");

  if (!name || !email || !password) {
    showFormMessage(signUpForm, "Please complete all fields.");
    return;
  }
  if (!validateEmail(email)) {
    showFormMessage(signUpForm, "Please enter a valid email address.");
    return;
  }
  if (password.length < 6) {
    showFormMessage(signUpForm, "Password must be at least 6 characters.");
    return;
  }
  showFormMessage(signUpForm, "Account details validated (demo).", true);
  showToast("Sign up demo submitted");
});
