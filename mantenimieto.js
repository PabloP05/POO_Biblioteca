/**
 * En la clase de mantenimiento tendre las instancias de usuarios y de libros, ademas de los metodos
 * que utilizaré en el programa.
 */

import { Libro } from './libros.js';
import{Usuario} from './usuario.js'
import {UsuarioVip} from './usuarioVip.js'

export class Mantenimieto{
     
    

    #libros = [];
    #usuarios = [];
    #usuariosVip = []
    
    
    procesoPrestar() {
            let user = prompt('nombre usuario :');
            let indiceUsuario = this.#usuarios.findIndex(n => n.obtenerNombre == user); //obtengo el indice donde está guardado el usuario 
            let titulo = prompt('titulo del libro');
            let indiceLibro = this.#libros.findIndex(libro => libro.TituloScar == titulo);//obtengo el indice donde está guardado el libro 

            this.#libros[indiceLibro].prestarLibros();
            this.#usuarios[indiceUsuario].llevarseLibro(this.#libros[indiceLibro]);
}

 procesoDevolver(){
            let user = prompt('nombre usuario :');
            let indiceUsuario = this.#usuarios.findIndex(n => n.obtenerNombre == user); //obtengo el indice donde está guardado el usuario 
            let titulo = prompt('titulo del libro');
            let indiceLibro = this.#libros.findIndex(libro => libro.TituloScar == titulo);//obtengo el indice donde está guardado el libro 

            this.#libros[indiceLibro].prestarLibros();
            this.#usuarios[indiceUsuario].devolverLibro(this.#libros[indiceLibro]);
}

 registroLibros() {
            let libro = new Libro();
            libro.Autor = prompt('autor');
            libro.Titulo = prompt('titulo');
            this.#libros.push(libro);
}


 registroUsuarios() {
        let usuario = new Usuario();
            usuario.Nombre = prompt('nombre Usuario');
            usuario.Edad = Number(prompt('edad'));
            usuario.Telefono = prompt('telefono');
            this.#usuarios.push(usuario);
    }
    
    mostrarLibros() {
        console.log(this.#libros);
    }

    mostrarUsuarios() {
        console.log(this.#usuarios);
    }

    generaraUsuarioVip() {
        let uVip = new UsuarioVip();
        uVip.Nombre = prompt('nombre Usuario');
        uVip.Edad = Number(prompt('edad'));
        uVip.Telefono = prompt('telefono');
        this.#usuariosVip.push(uVip);
    }
}