let menu = [
    { nombre: "Arroz con pollo", precio: 12, stock: 5 },
    { nombre: "Lomo saltado", precio: 18, stock: 3 },
    { nombre: "Sopa", precio: 8, stock: 10 }
];


// MOSTRAR MENU
function renderMenu() {

    const output = document.getElementById("output");

    let html = "<ul>";

    for (let i = 0; i < menu.length; i++) {

        const plato = menu[i];

        html += `<li>${plato.nombre} — S/ ${plato.precio} — Stock: ${plato.stock}</li>`;

    }

    html += "</ul>";

    output.innerHTML = html;

}


// AGREGAR PLATO
function agregarPlatoDemo() {

    const nuevoPlato = {
        nombre: "Pollo a la brasa",
        precio: 20,
        stock: 4
    };

    menu.push(nuevoPlato);

    renderMenu();

}


// CONTAR PLATOS
function contarPlatos() {

    const output = document.getElementById("output");

    output.innerHTML = "Total de platos: " + menu.length;

}


// BUSCAR PLATO
function buscarPlato() {

    const nombre = prompt("Ingrese el nombre del plato:");

    const resultado = menu.find(plato => plato.nombre.toLowerCase() === nombre.toLowerCase());

    const output = document.getElementById("output");

    if (resultado) {

        output.innerHTML = `Encontrado: ${resultado.nombre} - S/ ${resultado.precio}`;

    } else {

        output.innerHTML = "Plato no encontrado";

    }

}


// FILTRAR STOCK
function filtrarStock() {

    const disponibles = menu.filter(plato => plato.stock > 4);

    const output = document.getElementById("output");

    let html = "<h3>Platos con buen stock</h3><ul>";

    disponibles.forEach(plato => {

        html += `<li>${plato.nombre} - Stock: ${plato.stock}</li>`;

    });

    html += "</ul>";

    output.innerHTML = html;

}


// RESUMEN MENU
function resumenMenu() {

    const resumen = menu.map(plato => `${plato.nombre} (S/ ${plato.precio})`);

    const output = document.getElementById("output");

    output.innerHTML = resumen.join("<br>");

}


// ELIMINAR PLATO
function eliminarPlato() {

    menu.pop();

    renderMenu();

}


// EJECUTAR ACCION DEL SELECT
function ejecutarAccion() {

    const accion = document.getElementById("accion").value;

    if (accion === "contar") {
        contarPlatos();
    }

    else if (accion === "buscar") {
        buscarPlato();
    }

    else if (accion === "filtrar") {
        filtrarStock();
    }

    else if (accion === "resumen") {
        resumenMenu();
    }

}


// EVENTOS
document.getElementById("btnMostrar").addEventListener("click", renderMenu);

document.getElementById("btnAgregar").addEventListener("click", agregarPlatoDemo);

document.getElementById("btnEliminar").addEventListener("click", eliminarPlato);

document.getElementById("btnAccion").addEventListener("click", ejecutarAccion);