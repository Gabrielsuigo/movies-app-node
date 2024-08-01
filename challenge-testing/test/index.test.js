const { CarritoCompra } = require("../index.js")


describe('class CarritoCompra: ', () => {

    it('la clase carritoCompra debe existir', () => {
        expect(CarritoCompra).toBeDefined()
        expect(CarritoCompra).toBeInstanceOf(Function)
        expect(typeof CarritoCompra).toBe('function')
    });

    it('puedo instanciar objetos de su clase', () => {
        const carrito = new CarritoCompra
        expect(carrito).toBeInstanceOf(CarritoCompra)
    });
    it('Debe tener los siguientes metodos', () => {
        expect(CarritoCompra.prototype.constructor).toBeDefined()
        expect(CarritoCompra.prototype.agregarProducto).toBeDefined()
        expect(CarritoCompra.prototype.aplicarDescuento).toBeDefined()
        expect(CarritoCompra.prototype.calcularTotal).toBeDefined()
    });

    describe('constructor: ', () => {
        it('Inicializa el carrito como un array vacio', () => {
            const carrito = new CarritoCompra()
            expect(Array.isArray(carrito.producto)).toBe(true)
        });

        describe('agregarProducto: ', () => {
            it('recibe un objeto representando un producto y lo agrega al carrito', () => {
                const carrito = new CarritoCompra()
                const nuevoProducto = {
                    nombre: '12 pro max',
                    precio: 300,
                    cantidad: 10,
                    marca: 'iphone'
                }
                carrito.agregarProducto(nuevoProducto)


                expect(carrito.producto).toEqual([nuevoProducto]);
                expect(carrito.producto).toContainEqual(nuevoProducto);
                expect(carrito.producto.length).toBe(1)

            })

            it('recibe muchos objetos representando productos y los agrega al carrito', () => {
                const carrito = new CarritoCompra()
                const arrayProductos = [
                    {
                        nombre: 'xr',
                        precio: 150,
                        cantidad: 4,
                        marca: 'iphone'
                    }, {
                        nombre: '11 pro max',
                        precio: 200,
                        cantidad: 3,
                        marca: 'iphone'
                    }, {
                        nombre: '12 pro max',
                        precio: 250,
                        cantidad: 10,
                        marca: 'iphone'
                    }, {
                        nombre: '13 pro max',
                        precio: 300,
                        cantidad: 8,
                        marca: 'iphone'
                    }
                ]
                arrayProductos.forEach(producto => carrito.agregarProducto(producto))


                expect(carrito.producto).toEqual(arrayProductos)
                expect(carrito.producto).toContainEqual({

                    nombre: '13 pro max',
                    precio: 300,
                    cantidad: 8,
                    marca: 'iphone'
                })
                expect(carrito.producto).toContainEqual({

                    nombre: '12 pro max',
                    precio: 250,
                    cantidad: 10,
                    marca: 'iphone'

                })
                expect(carrito.producto.length).toBe(4)
            })
        })


        describe('calcularTotal: ', () => {
            it('Calcula el total de la compra sumando los precios de todos los productosen el carrito', () => {
                const carrito = new CarritoCompra()
                const arrayProductos = [
                    {
                        nombre: 'xr',
                        precio: 150,
                        cantidad: 4,
                        marca: 'iphone'
                    }, {
                        nombre: '11 pro max',
                        precio: 200,
                        cantidad: 3,
                        marca: 'iphone'
                    }, {
                        nombre: '12 pro max',
                        precio: 250,
                        cantidad: 10,
                        marca: 'iphone'
                    }, {
                        nombre: '13 pro max',
                        precio: 300,
                        cantidad: 8,
                        marca: 'iphone'
                    }
                ]
                arrayProductos.forEach(producto => carrito.agregarProducto(producto))
                expect(carrito.calcularTotal()).toBe(6100)
            })
        })

        describe('aplicarDescuento', () => {

            it('aplica un descuento al total de la compra según el porcentaje especificado', () => {
                const carrito = new CarritoCompra()
                const arrayProductos = [
                    {
                        nombre: 'xr',
                        precio: 150,
                        cantidad: 4,
                        marca: 'iphone'
                    }, {
                        nombre: '11 pro max',
                        precio: 200,
                        cantidad: 3,
                        marca: 'iphone'
                    }, {
                        nombre: '12 pro max',
                        precio: 250,
                        cantidad: 10,
                        marca: 'iphone'
                    }, {
                        nombre: '13 pro max',
                        precio: 300,
                        cantidad: 8,
                        marca: 'iphone'
                    }
                ]
                arrayProductos.forEach(producto => carrito.agregarProducto(producto))
                expect(carrito.aplicarDescuento(0)).toBe(6100)
                expect(carrito.aplicarDescuento(10)).toBe(5490)
                expect(carrito.aplicarDescuento(50)).toBe(3050)
                expect(carrito.aplicarDescuento(100)).toBe(0)
            })



        })




    })
})
