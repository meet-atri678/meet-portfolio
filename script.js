
// Function to add a new recommendation
function addRecommendation() {

    // Get recommendation text
    let recommendation = document.getElementById("new_recommendation").value.trim();

    // Check whether the input is empty
    if (recommendation === "") {
        alert("Please enter a recommendation before submitting!");
        return;
    }

    // Create a new recommendation element
    let newRecommendation = document.createElement("div");

    // Add recommendation class
    newRecommendation.className = "recommendation";

    // Add quotation marks and recommendation text
    newRecommendation.innerHTML =
        "<span>&#8220;</span>" +
        recommendation +
        "<span>&#8221;</span>";

    // Add the new recommendation to the page
    document.getElementById("all_recommendations")
        .appendChild(newRecommendation);

    // Clear the input field
    document.getElementById("new_recommendation").value = "";

    // Show popup only after successful submission
    showPopup();
}


// Function to display popup
function showPopup() {
    document.getElementById("popup").style.display = "block";
}


// Function to close popup
function closePopup() {
    document.getElementById("popup").style.display = "none";
}
