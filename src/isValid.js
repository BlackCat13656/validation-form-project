export const isValid = () => {
  const form = document.querySelector("form");

  let isValid = false;

  const validateForm = () => {
    isValid = form.checkValidity();
    console.log(isValid);
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    validateForm();
  });
};

//checkValidity() return true or false to a form OR element
//setCustomValidity("message")
//.validity: An object property on inputs (input.validity)
//     that tells you why validation failed (e.g., valueMissing, typeMismatch, rangeOverflow, patternMismatch
