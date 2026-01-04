// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Select the button using its ID
    const myButton = document.getElementById('actionButton');

    // Add a click event listener
    myButton.addEventListener('click', () => {
        alert('Hello! You have successfully connected your JavaScript!');
    });
    
});