# Anime Recommendation Website

## Project Overview
This is a full-stack Anime Recommendation web application built using **Node.js**, **Express**, **MySQL**, **HTML**, **CSS**, and **jQuery**.  
Users can enter their name, select an anime genre, and receive anime recommendations pulled from a database.

The server handles database queries and serves data to the client using API endpoints, while the client dynamically updates the page using jQuery.

---

## Project Structure

project-root/
│
├── server.js
│ - Express server
│ - Handles API requests
│ - Connects to the MySQL database
│
├── animes.sql
│ - SQL script used to create and populate the database
│
├── public/
│ - Contains all client-side files served by Express
│
│ ├── index.html
│ - Main page where users enter their name and select a genre
│
│ ├── recommend.html
│ - Page that displays anime recommendations
│
│ ├── style.css
│ - Styling for the website
│
│ ├── recommend.js
│ - Client-side JavaScript
│ - Handles user interaction and AJAX requests
│
│ └── images/
│ - Contains all anime image files used by the site