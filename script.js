
/* ==================================
   WOLF TV - JAVASCRIPT
   ================================== */

// TMDB SETTINGS
// We will add your API key later.

const API_KEY = "YOUR_TMDB_API_KEY";

const API_URL = "https://api.themoviedb.org/3";


// CHECK IF THE WEBSITE IS READY

console.log("Welcome to WolfTV!");


// MOVIE SEARCH FUNCTION

async function searchMovies() {

  const searchBox = document.getElementById("searchInput");

  if (!searchBox) {
    console.log("Search box not found yet.");
    return;
  }

  const searchText = searchBox.value.trim();

  if (searchText === "") {
    alert("Please enter a movie name.");
    return;
  }

  if (API_KEY === "YOUR_TMDB_API_KEY") {
    alert("We still need to connect your TMDB API key!");
    return;
  }

  try {

    const response = await fetch(
      `${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchText)}`
    );

    if (!response.ok) {
      throw new Error("Movie search failed.");
    }

    const data = await response.json();

    displayMovies(data.results);

  } catch (error) {

    console.error(error);
    alert("Something went wrong. Please try again.");

  }

}


// DISPLAY MOVIES

function displayMovies(movies) {

  const movieGrid = document.getElementById("movieGrid");

  if (!movieGrid) return;

  if (!movies || movies.length === 0) {
    movieGrid.innerHTML = "<p>No movies found.</p>";
    return;
  }

  movieGrid.innerHTML = "";

  movies.forEach(movie => {

    const card = document.createElement("div");

    card.className = "card";

    const poster = movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : "";

    card.innerHTML = `
      ${poster
        ? `<img src="${poster}" alt="Movie poster">`
        : "<div>🎬</div>"}

      <h3>${movie.title || "Unknown movie"}</h3>

      <p>
        ⭐ ${Number(movie.vote_average || 0).toFixed(1)}
      </p>

      <p>
        ${movie.release_date || "Release date unknown"}
      </p>
    `;

    movieGrid.appendChild(card);

  });

}


// WOLF TV FAVOURITES

function saveFavourite(movieName) {

  let favourites = JSON.parse(
    localStorage.getItem("wolfTVFavourites") || "[]"
  );

  if (!favourites.includes(movieName)) {

    favourites.push(movieName);

    localStorage.setItem(
      "wolfTVFavourites",
      JSON.stringify(favourites)
    );

    alert(movieName + " added to favourites!");

  } else {

    alert("This movie is already in your favourites.");

  }

}


// WEBSITE STARTUP

document.addEventListener("DOMContentLoaded", function() {

  console.log("WolfTV is ready!");

});
