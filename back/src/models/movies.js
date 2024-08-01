const mongoose = require("mongoose")

const movieConfig = {
    title: String,
    year: Number,
    director: String,
    duration: String,
    genre: Array,
    rate: Number,
    poster: String
}


const moviesSchema = new mongoose.Schema(movieConfig)

const Movie = mongoose.model("Movie", moviesSchema)

module.exports = {
    Movie
}



