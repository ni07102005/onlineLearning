const loginForm = document.getElementById('loginform');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    let isValid = true;

    // Clear any previous error messages
    clearErrors();

    // Validation logic
    if (username === '') {
        showError('loginUsername', 'Username is required');
        isValid = false;
    }

    if (password === '') {
        showError('loginPassword', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showError('loginPassword', 'Password must be at least 6 characters');
        isValid = false;
    }

    if (isValid) {
        console.log('Form Submitted');
        // You can now submit the form or send the data to the server
        // loginForm.submit();
    }
});

function showError(inputId, message) {
    const inputElement = document.getElementById(inputId);
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.innerText = message;
    inputElement.parentElement.appendChild(errorElement);
    inputElement.classList.add('input-error');
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach((error) => error.remove());

    const inputElements = document.querySelectorAll('.input-error');
    inputElements.forEach((input) => input.classList.remove('input-error'));
}

