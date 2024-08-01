const { Movie } = require("../models/movies.js")


async function getMoviesService (id){
  if (id){
    try {
      return await Movie.findById(id)
    } catch (error) {
      throw error
    }
  }
  try{
    return await Movie.find()
  }  catch (error) {
    throw error
  }  
}

async function createMovieService (movie){

try {
    return await Movie.create(movie)
} catch (error) {
    throw error
}

}

module.exports = {
    getMoviesService,
    createMovieService
}




  

















