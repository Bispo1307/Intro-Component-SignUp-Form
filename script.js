const form = document.querySelector(".form");
const inputFirstName = document.querySelector("#inputFirstName");
const inputLastName = document.querySelector("#inputLastName");
const inputEmail = document.querySelector("#inputEmail");
const inputPassword = document.querySelector("#inputPassword");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  checkFirstName();
  checkLastName();
  checkEmail();
  checkPassword();
});

inputFirstName.addEventListener("blur", () => {
  checkFirstName();
});

inputLastName.addEventListener("blur", () => {
  checkLastName();
});

inputEmail.addEventListener("blur", () => {
  checkEmail();
});

inputPassword.addEventListener("blur", () => {
  checkPassword();
});

function checkFirstName() {
  const valueFirstName = inputFirstName.value;

  if (valueFirstName === "") {
    errorInput(inputFirstName);
  } else {
    const formItem = inputFirstName.parentElement;
    formItem.className = "form-control";
  }
}

function checkLastName() {
  const valueLastName = inputLastName.value;

  if (valueLastName === "") {
    errorInput(inputLastName);
  } else {
    const formItem = inputLastName.parentElement;
    formItem.className = "form-control";
  }
}

function checkEmail() {
  const valueEmail = inputEmail.value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (valueEmail === "") {
    errorInput(inputEmail);
  } else {
    const formItem = inputEmail.parentElement;
    formItem.className = "form-control";
  }
}

function checkPassword() {
  const valuePassword = inputPassword.value;

  if (valuePassword === "") {
    errorInput(inputPassword);
  } else {
    const formItem = inputPassword.parentElement;
    formItem.className = "form-control";
  }
}

function errorInput(input) {
  const formItem = input.parentElement;

  formItem.className = "form-control error";
}
