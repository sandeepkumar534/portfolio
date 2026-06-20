function showDetails(projectName) {
  alert("You clicked on " + projectName + "!");
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Thank you for your message, " + document.getElementById("name").value + "!");
});
