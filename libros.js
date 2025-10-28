/**Libro, que tendrá un título, un autor y tendremos que saber si el libro está disponible o no. 
 * También podremos mostrar la información del libro, podremos prestarlo y devolverlo (ambas funciones 
 * tendrán que cambiar el estado del libro, es decir, saber si está disponible o no).
 */


export class Libro{
    #titulo;
    #autor;
    #estado;

    constructor(titulo='',autor='',estado=true) {
        this.#autor = autor;
        this.#titulo = titulo;
        this.#estado = estado;
    }

    set Autor(autor) {
        this.#autor = autor;
    }
    set Titulo(titulo) {
        this.#titulo = titulo;
    }

    get AutorSacar() {
        return this.#autor;
    }
    get TituloScar() {
       return this.#titulo;
    }

    prestarLibros() {
        if (this.#estado) {
            this.#estado = false;
            console.log('prestado');
        } else {
            this.#estado = true;
        }
    }
    
}