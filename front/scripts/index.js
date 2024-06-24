function jsTarjetaHTML(movie){


const div = document.createElement('div')
const h1 = document.createElement('h1')
const button = document.createElement('button')
const img = document.createElement('img')

img.src = movie.poster
img.classList.add('cardImg')
img.alt = movie.title
img.background = movie.background

img.addEventListener('mouseenter', (imagen) => {
    const background = imagen.target.background
    const body = querySelector('body')
     body.style.backgroundImag = `url(${background})` 
})

h1.innerHTML = movie.title

button.innerHTML = 'ver';

div.classList.add('card')
div.appendChild(img)
div.appendChild(h1)
div.appendChild(button)

return div


}
const arrayHtmlCards = tempData.map(jsTarjetaHTML)
const cardContainer = document.querySelector("#cardContainer")

arrayHtmlCards.forEach((ele) => {
    cardContainer.appendChild(ele)

})



// console.log(tempData);

// const container = document.querySelector('div')

// tempData.forEach((movie) => {
//  const card = document.createElement('div');

//  const poster = document.createElement('img');
//  const title = document.createElement('a')
//  const director = document.createElement('h3')
//  const duration = document.createElement('p')
//  const rate = document.createElement('p')
// const year = document.createElement('p')
// const genre = document.createElement('p')

// // agregarle sus valores 

// poster.src = movie.poster
// title.textContent = movie.title
// director.textContent = movie.director
// duration.textContent = movie.duration
// rate.textContent = movie.rate
// year.textContent = movie.year
// genre.textContent = movie.genre.join(', ')

// card.append(poster, title, director, duration, rate, year, genre)

// container.appendChild(card)
// })