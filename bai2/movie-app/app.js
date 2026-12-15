const movieService = require("./movieService");

function printMovies(movies) {
    if (movies.length === 0) {
        console.log("Không tìm thấy phim");
    } else {
        console.table(movies);
    }
}

printMovies(movieService.findByTitle("iron"));

printMovies(movieService.findByTitle("abc"));

printMovies(movieService.filterByGenre("action"));