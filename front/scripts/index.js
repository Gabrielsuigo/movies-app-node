const { transformarData } = require('./transformarData.js')
const { datosFallidos } = require('./datosFallidos.js')
const axios = require('axios')
const { crearMovie } = require("./appMovie.js")

const cardContainer = document.querySelector("#cardContainer");

if(cardContainer){

    async function getData(){
        try {
            const Response = await axios.get("http://localhost:3000/movies")
            transformarData(Response.data.data)
        } catch (error) {
            datosFallidos()
        }
    }
    
getData()
} else {
    crearMovie()
}
    

