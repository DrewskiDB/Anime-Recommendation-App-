/*
 * Drew Bryan
 * recommend.js
 * This file handles BOTH pages:
 *  - index.html: load genres + send user to recommendation page
 *  - recommendation.html: load anime list + next/prev navigation
 */

let localDataCache = null;

/**
 * When the DOM is ready, run pageLoadedMain().
 */
$(pageLoadedMain);

/**
 * Detect which page we are on and run the correct "main" function.
 */
function pageLoadedMain() {
  if (isIndexPage()) {
    indexMain();
  } else if (isRecommendationPage()) {
    recommendationMain();
  }
}


/**
 * Returns true if we're on the index page.
 * We detect this by checking for an element that ONLY exists on index.html.
 */
function isIndexPage() {
  return $("#recommend-btn").length > 0; // only exists on index page
}

/**
 * Returns true if we're on the recommendation page.
 * We detect this by checking for an element that ONLY exists on recommendation.html.
 */
function isRecommendationPage() {
  return $("#next-anime").length > 0; // only exists on recommendation page
}


/**
 * Sets up the index page:
 *  - loads genres into the dropdown
 *  - attaches the button click handler
 */
function indexMain() {
  loadGenresIntoSelect("#genre-select");
  $("#recommend-btn").click(onStart);
}

/**
 * Runs when the user clicks "Recommend" on the index page.
 * Validates name + genre selection, then navigates to recommendation.html.
 */
function onStart() {
  let userName = $("#name").val().trim();
  let genreId = $("#genre-select").val();

  // Basic validation
  if (!userName) {
    alert("Please enter your name.");
    return;
  }
  if (!genreId) {
    alert("Please select a genre.");
    return;
  }

  goToRecommendationPage(userName, genreId);
}

/**
 * Sends the user to recommendation.html, passing name + genre in the URL query string.
 */
function goToRecommendationPage(userName, genreId) {
  let url =
    "recommendation.html?user_name=" +
    encodeURIComponent(userName) +
    "&genre_id=" +
    encodeURIComponent(genreId);

  window.location.href = url;
}

let currentList = [];       // the anime rows returned from server
let currentIndex = 0;       // which anime we're currently showing
let currentUserName = "";   // from URL
let currentGenreId = "";    // from URL

/**
 * Sets up the recommendation page:
 *  - reads URL params (user_name, genre_id)
 *  - saves the request (optional logging endpoint)
 *  - sets the greeting text
 *  - loads genres into dropdown
 *  - loads anime recommendations for the current genre
 *  - attaches event listeners (dropdown, next, prev)
 */
function recommendationMain() {
  currentUserName = getUrlParam("user_name");
  currentGenreId = getUrlParam("genre_id");

  // Save the request if we have both values (writes to DB / logging table)
  if (currentGenreId && currentUserName) {
    saveRequest(currentUserName, currentGenreId);
  }

  // Update title greeting
  setGreeting(currentUserName);

  // Load genres and then continue setup once we have the genre list
  loadGenresIntoSelect("#genre-select", function (genres) {
    // If no genre_id in URL, default to the first genre in the list
    if (!currentGenreId && genres.length > 0) {
      currentGenreId = String(genres[0].genre_id);
      setGenreInUrl(currentGenreId);
    }

    // Ensure dropdown shows the current genre
    $("#genre-select").val(String(currentGenreId));

    // Update text label(s) showing the current genre name
    updateGenreLabelFromDropdown();

    // Load anime list for the current genre
    loadRecommendations(currentGenreId);

    // Attach listeners (only after dropdown exists / has options)
    $("#genre-select").change(onGenreChange);
    $("#next-anime").click(showNext);
    $("#prev-anime").click(showPrev);
  });
}

/**
 * Updates the heading text on recommendation.html.
 */
function setGreeting(userName) {
  if (userName) {
    $("#recommend-title").text("Here's animes for you " + userName);
  } else {
    $("#recommend-title").text("Here's animes for you");
  }
}

/**
 * Runs when the user changes the genre dropdown.
 * Updates URL + label + reloads anime list.
 */
function onGenreChange() {
  currentGenreId = $("#genre-select").val();
  setGenreInUrl(currentGenreId);
  updateGenreLabelFromDropdown();
  loadRecommendations(currentGenreId);
}

/**
 * Updates any UI label(s) that display the current genre name (and user name if used).
 */
function updateGenreLabelFromDropdown() {
  let genreName = $("#genre-select option:selected").text();
  $("#genre-name").text(genreName);

}

/* ---------------- Shared data loading ---------------- */

function loadLocalData(callback) {
  if (localDataCache) {
    callback(localDataCache);
    return;
  }

  $.getJSON("data/anime-data.json")
    .done(function (data) {
      localDataCache = data;
      callback(data);
    })
    .fail(function () {
      alert("Could not load anime data locally. Make sure the data file exists.");
    });
}

/**
 * Loads genres from /genres and fills a <select>.
 * Falls back to the local JSON file when the server is unavailable.
 */
function loadGenresIntoSelect(selectId, callback) {
  $.get("/genres")
    .done(function (genres) {
      if (typeof genres === "string") {
        genres = JSON.parse(genres);
      }

      fillGenreSelect(selectId, genres, callback);
    })
    .fail(function () {
      loadLocalData(function (data) {
        fillGenreSelect(selectId, data.genres || [], callback);
      });
    });
}

function fillGenreSelect(selectId, genres, callback) {
  let $sel = $(selectId);
  $sel.empty();

  if (selectId === "#genre-select" && isIndexPage()) {
    $sel.append('<option value="">-- Select a genre --</option>');
  }

  genres.forEach(function (g) {
    $sel.append('<option value="' + g.genre_id + '">' + g.genre_name + "</option>");
  });

  if (callback) callback(genres);
}

/**
 * Loads anime recommendations for a given genre_id.
 * Stores the result in currentList and resets currentIndex to 0.
 */
function loadRecommendations(genreId) {
  $.get("/recommendations", { genre_id: genreId })
    .done(function (rows) {
      if (typeof rows === "string") {
        rows = JSON.parse(rows);
      }

      currentList = rows;
      currentIndex = 0;
      renderCurrentAnime();
    })
    .fail(function () {
      loadLocalData(function (data) {
        currentList = (data.anime || []).filter(function (anime) {
          return String(anime.genre_id) === String(genreId);
        });
        currentIndex = 0;
        renderCurrentAnime();
      });
    });
}

/**
 * Writes a request record to the server.
 * Falls back to browser storage if the server is unavailable.
 */
function saveRequest(userName, genreId) {
  $.post("/requests", {
    user_name: userName,
    genre_id: genreId,
  })
    .done(function () {
      console.log("Request saved:", userName, genreId);
    })
    .fail(function () {
      try {
        const existing = JSON.parse(localStorage.getItem("anime-requests") || "[]");
        existing.push({ user_name: userName, genre_id: genreId, timestamp: new Date().toISOString() });
        localStorage.setItem("anime-requests", JSON.stringify(existing));
      } catch (err) {
        console.log("Could not save request locally:", err);
      }
    });
}


/**
 * Renders the current anime (based on currentIndex) into the page.
 * If the list is empty, show a friendly "no results" message instead.
 */
function renderCurrentAnime() {
  if (!Array.isArray(currentList) || currentList.length === 0) {
    $("#anime-img").attr("src", "");
    $("#anime-title").text("No recommendations found");
    $("#anime-author").text("");
    $("#anime-release").text("");
    $("#anime-description").text("Try selecting a different genre.");
    $("#anime-counter").text("0 / 0");
    return;
  }

  let a = currentList[currentIndex];
  let imgPath = a.image_url ? a.image_url.replace("public/", "") : "";

  $("#anime-img").attr("src", imgPath);
  $("#anime-title").text(a.title || "Untitled");
  $("#anime-author").text(a.author || "");
  $("#anime-release").text(a.release_year || "");
  $("#anime-description").text(a.about || "");
  $("#anime-counter").text(currentIndex + 1 + " / " + currentList.length);
}

/**
 * Moves forward one anime (wraps around to the start).
 */
function showNext() {
  if (!Array.isArray(currentList) || currentList.length === 0){
    return;
  }
  currentIndex = (currentIndex + 1) % currentList.length;
  renderCurrentAnime();
}

/**
 * Moves backward one anime (wraps around to the end).
 */
function showPrev() {
  if (!Array.isArray(currentList) || currentList.length === 0){
        return;
  }
  currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
  renderCurrentAnime();
}


/**
 * Reads a query string value from the URL.
 */
function getUrlParam(name) {
  let params = new URLSearchParams(window.location.search);
  return params.get(name);
}

/**
 * Updates the URL query string with the selected genre_id
 * without reloading the page.
 */
function setGenreInUrl(genreId) {
  let params = new URLSearchParams(window.location.search);

  // Keep user_name in URL if we have it
  if (currentUserName) params.set("user_name", currentUserName);

  // Update genre_id
  params.set("genre_id", genreId);

  // Replace URL without refresh
  window.history.replaceState({},"", window.location.pathname + "?" + params.toString());
}
