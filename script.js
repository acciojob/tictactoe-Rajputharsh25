function removeColor() {
    // 1. Get the dropdown element
    const selectElement = document.getElementById("colorSelect");
    
    // 2. Identify the currently selected index
    const selectedIndex = selectElement.selectedIndex;

    // 3. Validation: Only remove if an item is actually selected
    // (selectedIndex is -1 if the list is empty or nothing is chosen)
    if (selectedIndex !== -1) {
        selectElement.remove(selectedIndex);
    }
}

// Ensure the button in main.html triggers this function
// If your HTML looks like <input type="button" onclick="removeColor()" ...> 
// then the above function is all you need.