
 // My Movie Watchlist
// Developer: Kouseila Kehoul

// DOM elements
const movieForm = document.querySelector("#movie-form");
const movieTitle = document.querySelector("#movie-title");
const movieList = document.querySelector("#movie-list");
const feedback = document.querySelector("#feedback");
const emptyMessage = document.querySelector("#empty-message");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearButton = document.querySelector("#clear-list");
const confirmDialog = document.querySelector("#confirm-dialog");
const cancelButton = document.querySelector("#cancel-btn");
const confirmButton = document.querySelector("#confirm-btn");

// Application data
const storageKey = "mtm6302-movie-watchlist";

let movies = [];
let currentFilter = "all";

// Display feedback
function showFeedback(message, type = "success") {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
    feedback.style.color = type === "error" ? "#b91c1c" : "#166534";
}

// Save movies
function saveMovies() {
    try {
        localStorage.setItem(storageKey, JSON.stringify(movies));
        return true;
    } catch (error) {
        showFeedback("Your changes could not be saved.", "error");
        return false;
    }
}

// Restore saved movies
function loadMovies() {
    try {
        const savedMovies = localStorage.getItem(storageKey);

        if (savedMovies !== null) {
            const data = JSON.parse(savedMovies);

            if (!Array.isArray(data) || !data.every(movie =>
                movie &&
                typeof movie.id === "string" &&
                typeof movie.title === "string" &&
                typeof movie.watched === "boolean"
            )) {
                throw new Error("Invalid saved data");
            }

            movies = data;
        }
    } catch (error) {
        movies = [];
        showFeedback("Saved movies could not be loaded.", "error");
    }
}

// Update filter buttons
function updateFilters() {
    filterButtons.forEach(button => {
        const isActive = button.dataset.filter === currentFilter;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

// Display movies
function renderMovies() {
    movieList.innerHTML = "";

    let filteredMovies = movies;

    if (currentFilter === "to-watch") {
        filteredMovies = movies.filter(movie => !movie.watched);
    } else if (currentFilter === "watched") {
        filteredMovies = movies.filter(movie => movie.watched);
    }

    filteredMovies.forEach(movie => {
        const item = document.createElement("li");
        item.className = "movie-item";
        item.dataset.id = movie.id;

        const info = document.createElement("div");
        info.className = "movie-info";

        const title = document.createElement("h3");
        title.textContent = movie.title;

        const status = document.createElement("span");
        status.className = movie.watched
            ? "status watched"
            : "status to-watch";

        status.textContent = movie.watched
            ? "Watched"
            : "To Watch";

        info.append(title, status);

        const actions = document.createElement("div");
        actions.className = "movie-actions";

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "watched-checkbox";
        checkbox.checked = movie.watched;
        checkbox.setAttribute("aria-label", `Mark ${movie.title} as watched`);

        label.append(checkbox, " Watched");

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove ${movie.title}`);

        actions.append(label, removeButton);
        item.append(info, actions);
        movieList.appendChild(item);
    });

    // Empty states
    emptyMessage.hidden = filteredMovies.length !== 0;

    if (movies.length === 0) {
        emptyMessage.textContent = "No movies yet. Add your first movie!";
    } else if (currentFilter === "watched") {
        emptyMessage.textContent = "No watched movies yet.";
    } else if (currentFilter === "to-watch") {
        emptyMessage.textContent = "No movies to watch.";
    }

    clearButton.disabled = movies.length === 0;

    updateFilters();
}

// F1: Add a movie
function addMovie(event) {
    event.preventDefault();

    const title = movieTitle.value.trim();

    movieTitle.removeAttribute("aria-invalid");

    if (title === "") {
        showFeedback("Please enter a movie title.", "error");
        movieTitle.setAttribute("aria-invalid", "true");
        movieTitle.focus();
        return;
    }

    const duplicate = movies.some(movie =>
        movie.title.toLowerCase() === title.toLowerCase()
    );

    if (duplicate) {
        showFeedback("This movie is already on your list.", "error");
        movieTitle.setAttribute("aria-invalid", "true");
        movieTitle.focus();
        return;
    }

    const newMovie = {
        id: crypto.randomUUID(),
        title: title,
        watched: false
    };

    movies.push(newMovie);
    currentFilter = "all";

    renderMovies();

    movieForm.reset();
    movieTitle.focus();

    if (saveMovies()) {
        showFeedback("Movie added successfully.");
    }
}

// F2: Change watched status
function changeWatchedStatus(event) {
    if (!event.target.matches(".watched-checkbox")) {
        return;
    }

    const item = event.target.closest(".movie-item");
    const movie = movies.find(movie => movie.id === item.dataset.id);

    if (movie) {
        movie.watched = event.target.checked;

        renderMovies();

        const updatedItem = Array.from(movieList.children).find(
            element => element.dataset.id === movie.id
        );

        if (updatedItem) {
            updatedItem.querySelector(".watched-checkbox").focus();
        } else {
            document.querySelector(".filter-btn.active").focus();
        }

        if (saveMovies()) {
            showFeedback("Movie status updated.");
        }
    }
}

// F3: Filter movies
function filterMovies(event) {
    currentFilter = event.currentTarget.dataset.filter;
    feedback.textContent = "";
    renderMovies();
}

// F4: Remove a movie
function removeMovie(event) {
    if (!event.target.matches(".remove-btn")) {
        return;
    }

    const item = event.target.closest(".movie-item");
    const movieId = item.dataset.id;

    movies = movies.filter(movie => movie.id !== movieId);

    renderMovies();
    document.querySelector(".filter-btn.active").focus();

    if (saveMovies()) {
        showFeedback("Movie removed successfully.");
    }
}

// Clear all movies
function clearMovies() {
    try {
        localStorage.removeItem(storageKey);

        movies = [];
        currentFilter = "all";

        confirmDialog.close();
        renderMovies();
        movieTitle.focus();

        showFeedback("Your watchlist has been cleared.");
    } catch (error) {
        confirmDialog.close();
        showFeedback("Your saved data could not be cleared.", "error");
    }
}

// Event listeners
movieForm.noValidate = true;

movieForm.addEventListener("submit", addMovie);

movieTitle.addEventListener("input", () => {
    movieTitle.removeAttribute("aria-invalid");
    feedback.textContent = "";
});

movieList.addEventListener("change", changeWatchedStatus);
movieList.addEventListener("click", removeMovie);

filterButtons.forEach(button => {
    button.addEventListener("click", filterMovies);
});

clearButton.addEventListener("click", () => {
    confirmDialog.showModal();
    cancelButton.focus();
});

cancelButton.addEventListener("click", () => {
    confirmDialog.close();
});

confirmButton.addEventListener("click", clearMovies);

// Initialize application
loadMovies();
renderMovies();
