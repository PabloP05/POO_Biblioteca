import { Usuario } from './usuario.js';

class UsuarioVip extends Usuario{
    #sitioReservado
    constructor(nombre = '', edad = 0, telefono = '') {
        super(nombre, edad, telefono);
        this.#sitioReservado = '';
    }

    reservarSitio(nombreSitio) {
        this.#sitioReservado = nombreSitio;
    }
}