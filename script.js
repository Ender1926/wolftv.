/* WOLF TV - FRONT-END BEHAVIOUR */
const API_KEY = "YOUR_TMDB_API_KEY";
const API_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

async function loadCollection(endpoint, targetId, type) {
  const target = document.getElementById(targetId);
  if (!target || !API_KEY || API_KEY === "YOUR_TMDB_API_KEY") return;
  try {
    const response = await fetch(`${API_URL}/${endpoint}?api_key=${API_KEY}&language=en-US&page=1`);
    if (!response.ok) throw new Error(`TMDB request failed: ${response.status}`);
    const data = await response.json();
    renderTitles(data.results || [], target, type);
  } catch (error) {
    console.error("WOLF TV could not load titles:", error);
    target.innerHTML = '<p class="load-message">Unable to load titles right now. Please try again later.</p>';
  }
}

function renderTitles(items, target, type) {
  if (!items.length) {
    target.innerHTML = '<p class="load-message">No titles found.</p>';
    return;
  }
  target.innerHTML = "";
  items.slice(0, 12).forEach(item => {
    const title = item.title || item.name || "Untitled";
    const date = item.release_date || item.first_air_date || "";
    const card = document.createElement("article");
    card.className = "movie-card";
    const poster = item.poster_path ? IMAGE_URL + item.poster_path : "";
    const image = poster
      ? `<img src="${poster}" alt="${escapeHTML(title)} poster" loading="lazy">`
      : '<div class="poster-placeholder">◈</div>';
    card.innerHTML = `${image}<h3>${escapeHTML(title)}</h3><p>★ ${Number(item.vote_average || 0).toFixed(1)} ${date ? " · " + date.slice(0,4) : ""}</p>`;
    target.appendChild(card);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[char]);
}

async function searchMovies(query) {
  const target = document.getElementById("movieGrid");
  if (!target || !API_KEY || API_KEY === "YOUR_TMDB_API_KEY") {
    alert("Add your TMDB API key in script.js to enable live movie search.");
    return;
  }
  try {
    const response = await fetch(`${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Movie search failed");
    const data = await response.json();
    renderTitles(data.results || [], target, "movie");
  } catch (error) {
    console.error(error);
    target.innerHTML = '<p class="load-message">Search failed. Please try again.</p>';
  }
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome to WOLF TV!");
  loadCollection("trending/movie/week", "movieGrid", "movie");
  loadCollection("tv/popular", "seriesGrid", "tv");
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  if (form && input) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const query = input.value.trim();
      if (query) searchMovies(query);
    });
  }
});
