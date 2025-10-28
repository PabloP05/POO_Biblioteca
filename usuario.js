/**Usuario, del que conoceremos su nombre, edad, teléfono y los libros que tiene prestados 
 * (usar las estructura de datos que queráis). El usuario podrá prestar un libro (añadirlo a la estructura 
 * de datos X) y devolver un libro (lo quita de la estructura de datos X y le cambia el estado).
 */

export class Usuario{
    #nombre;
    #edad;
    #telefono;
    #libros = {};

    constructor(nombre = '', edad = 0, telefono = '') {
        this.#nombre = nombre;
        this.#edad = edad;
        this.#telefono = telefono;
    }

    set Nombre(nombre) {
        this.#nombre = nombre;
    }
    set Edad(edad) {
        this.#edad = edad;
    }
    set Telefono(telefono) {
        this.#telefono = telefono;
    }


    get obtenerNombre() {
        return this.#nombre;
    }



    llevarseLibro(libro) {
        this.#libros[libro] = libro;
    }
    devolverLibro(libro) {
        delete this.#libros[libro];
    }

}