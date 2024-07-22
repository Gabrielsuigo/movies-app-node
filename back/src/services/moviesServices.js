const basedeDatos = [

    {
      title: "Guardians of the Galaxy Vol. 2",
      year: 2017,
      director: "James Gunn",
      duration: "2h 16min",
      genre: ["Action", "Adventure", "Comedy"],
      rate: 7.7,
      poster:
        "https://m.media-amazon.com/images/M/MV5BNjM0NTc0NzItM2FlYS00YzEwLWE0YmUtNTA2ZWIzODc2OTgxXkEyXkFqcGdeQXVyNTgwNzIyNzg@._V1_SX300.jpg",
      background: "https://th.bing.com/th/id/R.bb61d480b327e16a29fb99d9e07350a9?rik=qj78%2fXsTdkOgVg&riu=http%3a%2f%2fpixelz.cc%2fwp-content%2fuploads%2f2017%2f11%2fguardians-of-the-galaxy-vol-2-2017-uhd-8k-wallpaper.jpg&ehk=lEXhnmuiCJ7ONEdkyHhQFabNH6M0SwPaET4nn8GsO78%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      title: "Star Wars: Episode IV - A New Hope",
      year: 1977,
      director: "George Lucas",
      duration: "2h 1min",
      genre: ["Action", "Adventure", "Fantasy", "Sci-Fi"],
      rate: 8.7,
      poster:
        "https://m.media-amazon.com/images/M/MV5BOTA5NjhiOTAtZWM0ZC00MWNhLThiMzEtZDFkOTk2OTU1ZDJkXkEyXkFqcGdeQXVyMTA4NDI1NTQx._V1_SX300.jpg",
      background: "https://th.bing.com/th/id/R.8ed49dbc22a57317569a11e0bfedf658?rik=uFnwrXKhl3ZbiA&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2ff%2f8%2f5%2f126751.jpg&ehk=oQ5TdNDCC15I2XnbndWCY18jJMD5r0t2mOYpagKanFo%3d&risl=&pid=ImgRaw&r=0",
    },
    {
      title: "The Lord of the Rings: The Fellowship of the Ring",
      year: 2001,
      director: "Peter Jackson",
      duration: "2h 58min",
      genre: ["Action", "Adventure", "Drama", "Fantasy"],
      rate: 8.8,
      poster:
        "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_SX300.jpg",
      background: "https://www.wallpapertip.com/wmimgs/54-540833_lord-of-the-rings-background.jpg",
    },
  ];
  




function getMoviesService (){
    return basedeDatos

}

function createMovieService (movie){
    basedeDatos.push(movie)
  }
  



module.exports = {
    getMoviesService,
    createMovieService
}











