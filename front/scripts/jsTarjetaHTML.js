function jsTarjetaHTML(movie) {

    const div = document.createElement('div')
    const h1 = document.createElement('h1')
    const button = document.createElement('button')
    const img = document.createElement('img')

    img.src = movie.poster
    img.classList.add('cardImg')
    img.alt = movie.title
    img.background = movie.background

    img.addEventListener('mouseenter', (imagen) => {
        const background = imagen.target.background || "https://i.pinimg.com/originals/4c/c6/24/4cc624b6056f1e1c8d0c4e37d546a125.jpg"
        const body = document.querySelector('body')
        body.style.backgroundImage = `url(${background})`
    })

    h1.innerHTML = movie.title

    button.innerHTML = 'ver ahora';

    div.classList.add('card')
    div.appendChild(img)
    div.appendChild(h1)
    div.appendChild(button)

    return div
}

module.exports = {
   jsTarjetaHTML
}