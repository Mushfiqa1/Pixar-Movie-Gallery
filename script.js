// ChatGPT Conversation Links:
// 1. https://chatgpt.com/share/67e6ef5c-f678-8008-aced-98e266515f3e
// 2.
// Add as many links as needed


// Get references to HTML elements also known as DOM elements
const fileInput = document.getElementById("moviefile");
const yearFilter = document.getElementById("movie-year");
const directorFilter = document.getElementById("movie-director");
const orderFilter = document.getElementById("movie-order");
const searchInput = document.getElementById("movie-search");
const movieContainer = document.getElementById("movie-posters");

// Global variable to store the movie data
let moviesData = [];

// Event listener for the file input (when a file is selected)
fileInput.addEventListener("change", function () {
    // Display the selected file name or "Choose File" if no file is selected
    document.getElementById("filename").textContent = fileInput.files[0]?.name || "Choose File";

    const fileReader = new FileReader();

    // Event listener for when the file is loaded
    fileReader.onload = function (event) {
        // Parse the JSON data from the file
        moviesData = JSON.parse(event.target.result).movies;
        // Populate the filter options based on the data
        populateFilters(moviesData);
        // Render the movies on the page
        renderMovies(moviesData);
    };
    // Read the first file as text
    fileReader.readAsText(fileInput.files[0]);
});


// Function to apply filters based on user selections
function applyFilters() {
    let filteredMovies = moviesData;

    // Filter by year if a specific year is selected
    if (yearFilter.value !== "All Years") {
        filteredMovies = filteredMovies.filter((movie) => new Date(movie.releaseDate).getFullYear().toString() === yearFilter.value);
    }

    // Filter by director if a specific director is selected
    if (directorFilter.value !== "All Directors") {
        filteredMovies = filteredMovies.filter((movie) => movie.director === directorFilter.value);
    }

    // Apply sorting
    filteredMovies = applySorting(filteredMovies);

    // Render the filtered movies
    renderMovies(filteredMovies);
}


// Function to apply sorting based on user selection
function applySorting(movies) {
    if (orderFilter.value === "Descending") {
        return movies.sort((a, b) => b.imdbRating - a.imdbRating).reverse();
    } else {
        // Assumes ascending by default if not descending
        return movies;
    }
}

// Function to apply search filtering
function applySearch(searchTerm) {
    searchTerm = searchTerm.toLowerCase();
    renderMovies(
        moviesData.filter((movie) => movie.title.toLowerCase().includes(searchTerm))
    );
}

// Function to render the movies in the movie container
function renderMovies(movies) {
    movieContainer.innerHTML = movies.length
        ? movies
            .map(
            (movie) =>
                    `
    <div class="movie">
        <img src="images/${movie.posterUrl}" alt="${movie.title}">
        <div class="movie-info">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-director">${movie.director}</div>
            <div class="movie-year-rating">
                <span class="movie-year">${new Date(movie.releaseDate).getFullYear()}</span> | IMDb: <span class="movie-rating">${movie.imdbRating}</span>
            </div>
        </div>
    </div>`
            )
            .join("")
        : "<p>No movies found!</p>";
}

// Function to populate the year and director filter dropdowns
function populateFilters(movies) {
    // Extract unique years from the release dates and sort them in descending order
    const years = [...new Set(movies.map((movie) => new Date(movie.releaseDate).getFullYear()))].sort((a, b) => b - a);
    // Extract unique directors and sort them alphabetically
    const directors = [...new Set(movies.map((movie) => movie.director))].sort();

    // Populate the year filter dropdown
    yearFilter.innerHTML = "<option>All Years</option>" + years.map((year) => "<option>" + year + "</option>").join("");

    // Populate the director filter dropdown
    directorFilter.innerHTML = "<option>All Directors</option>" + directors.map((director) => "<option>" + director + "</option>").join("");
}

// Event listeners for filter changes
yearFilter.addEventListener("change", () => {
    searchInput.value = ""; // Clear the search input
    applyFilters();
});

directorFilter.addEventListener("change", () => {
    searchInput.value = "";
    applyFilters();
});

orderFilter.addEventListener("change", () => {
    searchInput.value = "";
    applyFilters();
});

// Event listener for search input
searchInput.addEventListener("input", () => {
    yearFilter.value = "All Years";
    directorFilter.value = "All Directors";
    orderFilter.value = "Ascending";
    applySearch(searchInput.value);
});
