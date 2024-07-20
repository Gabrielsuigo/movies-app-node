const { Router } = require("express")
const { getMovies } = require("../controllers/moviesControllers")
const router = Router()


router.get("/movies", getMovies)

module.exports = {
    router
}