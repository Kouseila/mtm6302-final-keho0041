// My Movie Watchlist
// Milestone 3 - JavaScript Implementation Plan
// Developer: Kouseila Kehoul

// 1. DATA STRUCTURE
// Create an array to store movie objects.
// Each movie contains:
// - id: unique identifier
// - title: movie title
// - watched: true or false

// Create a variable for the current filter.
// Default filter: "all".

// Local Storage key: mtm6302-movie-watchlist


// 2. DOM ELEMENTS
// Select the movie form and title input.
// Select the movie list container.
// Select the filter buttons.
// Select the Clear List button.
// Select the success and error messages.
// Select the confirmation dialog.
// Select the Cancel and Confirm buttons.


// 3. INITIALIZATION
// When the page loads:
// Retrieve saved movies from Local Storage.
// Convert the saved JSON into an array.
// If no saved data exists, use an empty array.
// If saved data is invalid, handle the error.
// Render the movie list.
// Update the empty state and button availability.


// 4. F1 - ADD A MOVIE
// Listen for the form submit event.
// Prevent the default form submission.
// Read and trim the movie title.
// Check if the title is empty.
// Check for duplicate titles, ignoring capitalization.
// If invalid, display an error and keep the input.
// If valid, create a movie with a unique ID.
// Set watched to false.
// Add the movie to the array.
// Reset the filter to "all".
// Save the updated array to Local Storage.
// Render the updated movie list.
// Clear the input and display a success message.


// 5. F2 - CHANGE WATCHED STATUS
// Listen for checkbox changes using event delegation.
// Identify the movie using its unique ID.
// Update its watched property.
// Update the checkbox and status label.
// Save changes to Local Storage.
// Render the list using the current filter.
// Display a confirmation message.


// 6. F3 - FILTER MOVIES
// Listen for clicks on the filter buttons.
// Update the current filter.
// If "all", display every movie.
// If "to watch", display unwatched movies.
// If "watched", display watched movies.
// Update the active filter button.
// Render the filtered movie list.
// Display an appropriate message if no movies match.


// 7. F4 - REMOVE A MOVIE
// Listen for Remove button clicks using event delegation.
// Identify the movie using its unique ID.
// Remove the selected movie from the array.
// Save the updated array to Local Storage.
// Render the updated movie list.
// Display a success message.


// 8. CLEAR THE MOVIE LIST
// Listen for clicks on the Clear List button.
// Open the confirmation dialog.
// If Cancel is clicked, close the dialog.
// If Confirm is clicked, empty the movie array.
// Remove the application's saved movie data.
// Close the confirmation dialog.
// Render the empty state.
// Disable the Clear List button.
// Display a confirmation message.


// 9. RENDER MOVIES
// Create a function to display the movie collection.
// Clear the existing movie list.
// Apply the current filter.
// Create HTML elements for each matching movie.
// Display the movie title using textContent.
// Add the watched checkbox and status label.
// Add the Remove button.
// Assign the movie ID to its controls.
// Display the empty state when necessary.


// 10. LOCAL STORAGE
// Create a function to save movies.
// Convert the movie array to JSON.
// Store the JSON using the application storage key.
// Create a function to restore saved movies.
// Handle storage errors and display a warning.


// 11. INTERFACE FEEDBACK
// Create functions to display success messages.
// Create functions to display error messages.
// Hide previous messages when appropriate.
// Display general and filter-specific empty states.
// Update the Clear List button availability.


// 12. FINAL TESTING
// Test adding valid and invalid movie titles.
// Test duplicate movie titles.
// Test changing watched status.
// Test all three filters.
// Test removing individual movies.
// Test cancelling and confirming Clear List.
// Refresh the page to verify Local Storage.
// Test desktop and mobile layouts.
// Test keyboard navigation and accessibility.
// Check the browser console for errors.

// No external API is required.

// End of Milestone 3 JavaScript implementation plan.