let nombres = [];

// Definimos las funciones para que el código no falle al llamarlas
function agregarNombre() {
    let nombre = prompt("Ingresa el nombre:");
    if (nombre) {
        nombres.push(nombre);
        alert(nombre + " agregado con éxito.");
    }
}

function mostrarNombre() {
    if (nombres.length === 0) {
        alert("La lista está vacía.");
    } else {
        alert("Nombres en la lista:\n" + nombres.join("\n"));
    }
}

function mostrarMenu() {
    let opcion; // Declaramos la variable fuera para que el "while" pueda leerla

    do {
        opcion = prompt(
            `Opciones Disponibles:
            1.- Agregar nombres
            2.- Mostrar nombres
            3.- Salir`
        );

        switch (opcion) {
            case "1":
                agregarNombre();
                console.log("Agregando nombre");
                break;
            case "2":
                mostrarNombre();
                console.log("Se está mostrando el nombre");
                break;
            case "3":
                alert("Saliendo del programa");
                console.log("Saliendo del programa");
                break; // Importante para no caer en el default
            default:
                if (opcion !== null && opcion !== "3") {
                    alert("Opción no válida");
                    console.log("Opción no válida");
                }
                break;
        }

    } while (opcion !== "3" && opcion !== null);
    // El bucle sigue mientras la opción no sea 3 y no cierren el prompt
}

mostrarMenu();