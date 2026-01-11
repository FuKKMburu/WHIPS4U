// Interaction for Car Cards
function selectCar(modelName) {
    const contactEmail = "xavierdekimz12@gmail.com";
    
    // Create a confirmation dialog
    let userChoice = confirm("You selected the " + modelName + ".\n\nWould you like to email us about this car?");
    
    if (userChoice) {
        // Open email client with pre-filled subject
        window.location.href = `mailto:${contactEmail}?subject=Inquiry about ${modelName}`;
    }
}

// Update Year Automatically
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
});