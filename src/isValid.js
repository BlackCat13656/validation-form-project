export const isValid = () => {
  const form = document.querySelector("form");

  let isValid = false;

  function validateForm() {
    const inputs = document.querySelectorAll("input");
    const select = document.querySelector("select");

    inputs.forEach((input) => {
      if (input.getAttribute("name") === "email") {
        checkEmail(input);
      }
    });

    checkCountry(select);
  }

  // checks emain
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

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateForm();
  });
};

//checkValidity() return true or false to a form OR element
//setCustomValidity("message")
//.validity: An object property on inputs (input.validity)
//     that tells you why validation failed (e.g., valueMissing, typeMismatch, rangeOverflow, patternMismatch
