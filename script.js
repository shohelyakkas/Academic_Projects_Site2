// ChatGPT Conversation Links:
// 1.https://chatgpt.com/share/67d45236-9048-8003-bece-f77a5260be4d
// 2.https://chatgpt.com/share/67d4e43a-beec-8003-9071-442454779983
// 3. https://chatgpt.com/share/67d4e44d-187c-8003-aa6e-36ed35c25013
// Add as many links as needed

document.addEventListener("DOMContentLoaded", function () {
  const formContainer = document.getElementById("madlib-form-container");
  const form = document.getElementById("madlib-form");
  const inputs = document.querySelectorAll("input");
  const submitButton = document.getElementById("submit-btn");
  const storyContainer = document.getElementById("story-container");
  const resetButton = document.getElementById("reset-btn");

  // Attach input event listeners for validation
  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      validateInput(input); // Validate the current input
      checkFormValidity();  // Check overall form validity for enabling/disabling the submit button
    });
  });

  // Check overall form validity
  function checkFormValidity() {
    let isFormValid = true;
    inputs.forEach((input) => {
      if (!input.value.trim() || !validateInput(input)) {
        isFormValid = false;
      }
    });
    submitButton.disabled = !isFormValid; // Enable/disable the submit button
  }

  // Validation logic for individual inputs
  function validateInput(input) {
    const errorElement = document.getElementById(`${input.id}-error`);
    let isValid = true;
    let errorMessage = "";

    switch (input.id) {
      case "student-name":
        if (!/^[A-Z][a-zA-Z\s]*$/.test(input.value)) {
          isValid = false;
          errorMessage = "Name must start with a capital letter and contain only letters.";
        }
        break;

      case "professor-name":
        if (!/^[A-Z][a-zA-Z\s]*$/.test(input.value)) {
          isValid = false;
          errorMessage = "Professor's name must start with a capital letter and contain only letters.";
        }
        break;

      case "adjective":
        if (input.value.length < 5) {
          isValid = false;
          errorMessage = "Adjective must be at least 5 characters long.";
        }
        break;

      case "verb":
        if (!/^[a-zA-Z\s]+ing$/.test(input.value)) {
          isValid = false;
          errorMessage = "Verb must end in '-ing', such as 'running' or 'jumping'.";
        }
        break;

      case "number":
        if (!/^\d+$/.test(input.value) || input.value < 1 || input.value > 100) {
          isValid = false;
          errorMessage = "Please enter a number between 1 and 100.";
        }
        break;

      case "phone-number":
        if (!/^\d{3}-\d{3}-\d{4}$/.test(input.value)) {
          isValid = false;
          errorMessage = "Please enter a valid phone number (e.g., 123-456-7890).";
        }
        break;

      case "cartoon-character":
        if (input.value.trim() === "") { // Check for empty input
          isValid = false;
          errorMessage = "Please enter a cartoon character's name.";
        }
        break;

      case "song-title":
        if (input.value.trim() === "") { // Check for empty input
          isValid = false;
          errorMessage = "Please enter a song title.";
        }
        break;

      default:
        break;
    }

    // Show or hide error messages
    if (!isValid) {
      errorElement.innerText = errorMessage;
      errorElement.style.display = "block";
    } else {
      errorElement.style.display = "none";
    }

    return isValid;
  }

  // Handle form submission
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default form submission

    // Replace placeholders with actual user input
    document.getElementById("story-adjective").innerText = document.getElementById("adjective").value;
    document.getElementById("story-student-name").innerText = document.getElementById("student-name").value;
    document.getElementById("story-student-name-2").innerText = document.getElementById("student-name").value;
    document.getElementById("story-professor-name").innerText = document.getElementById("professor-name").value;
    document.getElementById("story-professor-name-2").innerText = document.getElementById("professor-name").value;
    document.getElementById("story-number").innerText = document.getElementById("number").value;
    document.getElementById("story-phone-number").innerText = document.getElementById("phone-number").value;
    document.getElementById("story-cartoon-character").innerText = document.getElementById("cartoon-character").value;
    document.getElementById("story-song-title").innerText = document.getElementById("song-title").value;
    document.getElementById("story-verb").innerText = document.getElementById("verb").value;
    document.getElementById("story-colour").innerText = document.getElementById("colour").value;
    // Update background color
  document.body.style.backgroundColor = document.getElementById("colour").value;
    // Hide the form and display the story
    formContainer.classList.add("hidden");
    storyContainer.classList.remove("hidden");
  });

  // Reset the form and story for another round
  resetButton.addEventListener("click", function () {
    form.reset();
    storyContainer.classList.add("hidden");
    formContainer.classList.remove("hidden");
    submitButton.disabled = true; // Disable submit button initially
  // Reset the background color
 document.body.style.backgroundColor = ''; // Resets to default

  });
 
});
