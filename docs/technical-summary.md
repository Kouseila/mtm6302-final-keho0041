# Technical Summary

Project: My Movie Watchlist
Developer: Kouseila Kehoul

## Variables

I used const to store DOM elements and the Local
Storage key. I used let for the movie array and
the current filter because their values can change.

## Objects

Each movie is stored as an object containing
three properties: id, title, and watched.
All movie objects are stored in an array.

## Functions

I organized the JavaScript into reusable functions:

- addMovie(): Adds and validates movies.
- renderMovies(): Displays the movie list.
- changeWatchedStatus(): Updates watched status.
- filterMovies(): Filters the movie list.
- removeMovie(): Removes a selected movie.
- clearMovies(): Clears the watchlist.
- saveMovies(): Saves movie data.
- loadMovies(): Restores saved data.
- showFeedback(): Displays feedback messages.
- updateFilters(): Updates the active filter.

## Logic

I used conditions to validate movie titles,
prevent duplicates, check watched status,
and display the correct empty messages.

## DOM Updates

The renderMovies() function creates and updates
HTML elements based on the movie array.
It also updates status labels, checkboxes,
and empty messages.

## DOM Events

I used addEventListener() to handle form
submissions, button clicks, checkbox changes,
and user input.

## Local Storage

The application uses the project-specific key
mtm6302-movie-watchlist.

JSON.stringify() converts movie data before saving.
JSON.parse() restores the saved movie data.

The application checks for saved data before
parsing it. Clearing the watchlist removes only
the application's own storage key.

## Data Sources

All movie titles are entered by the user.
No external API is used.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage

All application behaviour is implemented
in script.js without JavaScript frameworks.