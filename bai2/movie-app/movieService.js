const movies = require("./movies");

function findByTitle(keyword) {
    return movies.filter(function (movie) {
        return movie.title.toLowerCase().includes(keyword.toLowerCase());
    });
}

function filterByGenre(genre) {
    return movies.filter(function (movie) {
        return movie.genre.toLowerCase() === genre.toLowerCase();
    });
}

module.exports = { findByTitle, filterByGenre };