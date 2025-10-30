/**
 * Biblioteca, la cual contendrá muchos libros y muchos usuarios. 
 * Un usuario puede tener varios libros y además, podremos saber si un libro está disponible o no.
 */

import { Mantenimieto } from './mantenimieto.js';

let mantener = new Mantenimieto;
let opcion;

do {
    opcion = Number(prompt(
        "1 : agregar usuarios \n" +
        "2  : agregar libros \n" +
        "3 : prestar un libro a un usuario \n" +
        "4 devolver libro \n" +
        "5 : mostrar libros \n" +
        "6 : mostrar usuarios \n" +
        "7 : generar usuario vip \n"+
        "0 : SALIR"
    ));

    switch (opcion) {
        case 1:
            mantener.registroUsuarios();
            break;
    
        case 2:
            mantener.registroLibros();
            break;
        
        case 3:
            mantener.procesoPrestar();
            break;
         
        case 4:
            mantener.procesoDevolver();
            break;
        case 5:
            mantener.mostrarLibros();
            break;
        case 6:
            mantener.mostrarUsuarios();
            break;
        case 7:
            mantener.generaraUsuarioVip();
            break;
    }
}while(opcion!=0)




