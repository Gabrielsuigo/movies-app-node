
const crearMovie = window.submitForm = async () => {
    
    const title = document.querySelector("#title").value
    const director = document.querySelector("#director").value
    const year = document.querySelector("#year").value
    const duration = document.querySelector("#duration").value
    const poster = document.querySelector("#poster").value
    const rate = document.querySelector("#rate").value

const genre = [];
const genreCheckboxes = document.querySelectorAll('input[name="genre"]:checked');
  genreCheckboxes.forEach((checkbox) => {
      genre.push(checkbox.value);
   });

   if (!title || !director || !year || !duration || !poster || !rate || genre.length === 0) {
    alert("Por favor, complete todos los campos antes de enviar.");
    // return " terminar la ejecucion" // Terminar la ejecución si hay errores
}

   const objMovie = {
       title,
       director,
       year,
       duration,
       poster,
       rate,
       genre
    }

    try {
        const respuesta = await axios.post("http://localhost:3000/movies", objMovie)
        respuesta.status === 201 ? alert("Pelicula creada con exito") : null
    } catch (error) {
        alert(error.response.data.message);
    }
}
window.clearForm = async () => {
    // Limpiar todos los campos de entrada
    document.querySelector("#title").value = '';
    document.querySelector("#director").value = '';
    document.querySelector("#year").value = '';
    document.querySelector("#duration").value = '';
    document.querySelector("#poster").value = '';
    document.querySelector("#rate").value = '';

    // Desmarcar todos los checkboxes de género
    const genreCheckboxes = document.querySelectorAll('input[name="genre"]');
    genreCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
    });
}
module.exports = {

   crearMovie

}