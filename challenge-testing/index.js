// disponibilizar

class CarritoCompra{

    constructor(){
        this.producto = []

    }

    agregarProducto(objeto){
        this.producto.push(objeto)
    }

    calcularTotal(){
 return this.producto.reduce((acum, producto) => acum = acum + producto.precio * producto.cantidad, 0)
    }

    aplicarDescuento(descuento){
        const total = this.calcularTotal()
      return total - (total * descuento) / 100
    }

}

module.exports = { 
    CarritoCompra
}



