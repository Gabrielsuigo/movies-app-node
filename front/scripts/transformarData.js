const { jsTarjetaHTML } = require("./jsTarjetaHTML.js");

function transformarData(arregloDePeli) {
    let id = 1;
    arregloDePeli.forEach((movie) => {
        movie.id = id++

        switch (movie.id) {
            case 1:
                movie.background = "https://th.bing.com/th/id/R.bb61d480b327e16a29fb99d9e07350a9?rik=qj78%2fXsTdkOgVg&riu=http%3a%2f%2fpixelz.cc%2fwp-content%2fuploads%2f2017%2f11%2fguardians-of-the-galaxy-vol-2-2017-uhd-8k-wallpaper.jpg&ehk=lEXhnmuiCJ7ONEdkyHhQFabNH6M0SwPaET4nn8GsO78%3d&risl=&pid=ImgRaw&r=0"
                break;
            case 2:
                movie.background = "https://th.bing.com/th/id/R.8ed49dbc22a57317569a11e0bfedf658?rik=uFnwrXKhl3ZbiA&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2ff%2f8%2f5%2f126751.jpg&ehk=oQ5TdNDCC15I2XnbndWCY18jJMD5r0t2mOYpagKanFo%3d&risl=&pid=ImgRaw&r"
                break;
            case 3:
                movie.background = "https://www.wallpapertip.com/wmimgs/54-540833_lord-of-the-rings-background.jpg"
                break;
            default:
                break;
        }
    })
    const arrayHtmlCards = arregloDePeli.map(jsTarjetaHTML);

    arrayHtmlCards.forEach((elemento) => {
        cardContainer.appendChild(elemento)
    })

}
module.exports = {
    transformarData
}


