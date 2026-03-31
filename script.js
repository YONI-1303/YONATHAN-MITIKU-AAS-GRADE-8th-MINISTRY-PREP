// Function to handle the tab switching
function openYear(evt, yearName) {
    var i, tabcontent, tablinks;

    // 1. Get all elements with class="tab-content" and hide them
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // 2. Get all elements with class="tab-button" and remove the "active" class
    tablinks = document.getElementsByClassName("tab-button");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // 3. Show the current tab, and add an "active" class to the button that opened the tab
    document.getElementById(yearName).style.display = "block";
    evt.currentTarget.className += " active";
}

// Initial call to set the default tab (2024 in this case)
document.addEventListener('DOMContentLoaded', (event) => {
    // Check if the 2024 content exists and display it
    var defaultContent = document.getElementById("2024");
    if (defaultContent) {
        defaultContent.style.display = "block";
    }
});