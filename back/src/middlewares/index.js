function postMovieInfoValidation(req, res, next){

    const movieFields = ["title", "year", "director", "duration", "genre", "rate", "description", "poster"]
    const movieMissingFields = movieFields.filter(field => !req.body[field])

    if(movieMissingFields.length > 0){
        return res.status(400).json({
            message: `Error al validar la informacion de la pelicula, informacion faltante: ${movieMissingFields.join(", ")}`
        })
        
    }else{
        next()
    }
        
    
}
module.exports = {
    postMovieInfoValidation
}

