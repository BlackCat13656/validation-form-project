export const isValid = () => {
  const form = document.querySelector("form");

  let isValid = false;

  function validateForm() {
    const inputs = document.querySelectorAll("input");
    const select = document.querySelector("select");

    inputs.forEach((input) => {
      if (input.getAttribute("name") === "email") {
        checkEmail(input);
      } else if (input.getAttribute("name") === "zip") {
        checkZip(input);
      } else if (input.getAttribute("name") === "password") {
        checkPassword(input);
      } else if (input.getAttribute("name") === "password2") {
        checkPassword2(input);
      }
    });

    checkCountry(select);
  }

  // checks email
  function checkEmail(input) {
    const small = document.querySelector("#email").nextElementSibling;
    small.textContent = "";
    if (!input.validity.valid) {
      small.textContent = "Invalid email address";
    }
  }

  // checks country
  function checkCountry(input) {
    const small = document.querySelector("#country").nextElementSibling;
    small.textContent = "";
    if (input.value === "") {
      small.textContent = "Please select a country ";
    }
  }

  // check zip code - 5 digits
  function checkZip(input) {
    const small = document.querySelector("#zip").nextElementSibling;
    small.textContent = "";
    if (input.validity.valid === false) {
      small.textContent = input.title;
    }
  }

  //Minimum eight characters,
  // at least one uppercase letter
  // one lowercase letter
  // one number
  // one special character:

  // checks password 1
  function checkPassword(input) {
    const small = document.querySelector("#password").nextElementSibling;
    small.textContent = "";

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    const isValidPassword = passwordRegex.test(input.value);

    if (isValidPassword === false) {
      small.textContent = "Please enter a correct email password";

      // check for all of this
      //Minimum eight characters,
      // at least one uppercase letter
      // one lowercase letter
      // one number
      // one special character:
    }
  }

  // checks password 2
  function checkPassword2(input) {}

  // Event Listeners
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateForm();
  });
};

//checkValidity() return true or false to a form OR element
//setCustomValidity("message")
//.validity: An object property on inputs (input.validity)
//     that tells you why validation failed (e.g., valueMissing, typeMismatch, rangeOverflow, patternMismatch
