const { jsTarjetaHTML } = require('./jsTarjetaHTML.js');
const { tempData } = require('./tempData.js');


function datosFallidos(){
    alert ('Fallo la carga del servidor, se usara informacion temporal')
    
    const arrayHtmlCards = tempData.map(jsTarjetaHTML);
    arrayHtmlCards.forEach((elemento) => {
        cardContainer.appendChild(elemento)
    })
}


module.exports = {
datosFallidos
}
