const { Router } = require("express")
const moviesRouter = Router()
const { getMoviesControllers, postMovieController } = require("../controllers/moviesControllers")
const { postMovieInfoValidation } = require("../middlewares")



moviesRouter.get("/", getMoviesControllers)
moviesRouter.post("/", postMovieInfoValidation, postMovieController)

module.exports = {
    moviesRouter
}



