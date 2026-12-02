
// Display welcome message
function showMessage() {
    alert("Welcome to my personal website!");
}

// Display current date
function showDate() {
    document.getElementById("date").innerHTML =
        "Today's Date: " + new Date().toDateString();
}
