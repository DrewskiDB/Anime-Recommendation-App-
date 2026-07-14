/*
 * Drew Bryan
 * server.js
 * Express server for Anime Recommendation site
 * Handles:
 *  - Genre lookup
 *  - Anime recommendations by genre
 *  - Saving user requests
 */

var express = require("express");
var app = express();

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded form data (from jQuery $.post)
app.use(express.urlencoded({ extended: true }));

// Serve all static files from the "public" folder
// Serve static files from the project root so assets work after moving
app.use(express.static("."));


var mysql = require("mysql2");

/**
 * Creates and returns a MySQL connection.
 * We call this function inside each route so every request
 * gets its own connection.
 */
function makeConnection() {
    return mysql.createConnection({
        host: "localhost",
        user: "bryand",
        password: "$311dr365",
        database: "bryan_anime_recs"
    });
}



/**
 * GET /genres
 * 
 * Purpose:
 *  - Returns all available anime genres
 *  - Used to populate dropdown menus on the client
 * 
 * SQL:
 *  - Single-table SELECT
 */
app.get("/genres", function getGenres(req, res) {
    console.log("GET /genres called");

    var conn = makeConnection();

    var sql =
        "SELECT genre_id, genre_name " +
        "FROM genres " +
        "ORDER BY genre_name;";

    conn.query(sql, function (err, rows) {
        if (err) {
            console.log("Error in /genres:", err);
        } else {
            // Send rows back as JSON
            res.json(rows);
        }
    });

    // Close DB connection
    conn.end();
});

/**
 * GET /recommendations
 * 
 * Purpose:
 *  - Returns anime recommendations for a selected genre
 * 
 * Query params:
 *  - genre_id (number)
 * 
 * SQL:
 *  - JOIN between anime and genres tables
 *  - Filter by genre_id
 *  - Order newest releases first
 */
app.get("/recommendations", function getRecommendations(req, res) {
    console.log("GET /recommendations called");

    let genreID = req.query.genre_id;

    var conn = makeConnection();

    var sql =
        "SELECT anime.anime_id, anime.title, anime.release_year, " +
        "anime.author, anime.about, anime.image_url, genres.genre_name " +
        "FROM anime " +
        "JOIN genres ON anime.genre_id = genres.genre_id " +
        "WHERE anime.genre_id = ? " +
        "ORDER BY anime.release_year DESC " +
        "LIMIT 5;";

    conn.query(sql, [genreID], function (err, rows) {
        if (err) {
            console.log("Error in /recommendations:", err);
        } else {
            res.json(rows);
        }
    });

    // Close DB connection
    conn.end();
});

/**
 * POST /requests
 * 
 * Purpose:
 *  - Saves a user's recommendation request
 *  - Used for logging or analytics
 * 
 * Request body:
 *  - user_name
 *  - genre_id
 * 
 * SQL:
 *  - INSERT into requests table
 */
app.post("/requests", function addRequest(req, res) {
    console.log("POST /requests called");
    console.log("req.body =", req.body);

    let userName = req.body.user_name;
    let genreId = req.body.genre_id;

    var conn = makeConnection();

    var sql =
        "INSERT INTO requests (user_name, genre_id) " +
        "VALUES (?, ?);";

    conn.query(sql, [userName, genreId], function (err, result) {
        if (err) {
            console.log("Error in /requests:", err);
        } else {
            // Send success + inserted row ID back to client
            res.json({
                success: true,
                request_id: result.insertId
            });
        }
    });

    // Close DB connection
    conn.end();
});

app.listen(5116)
