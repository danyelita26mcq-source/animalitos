let estado = {
    productos: [
        { id: 1, nombre: "Comida", precio: 120.00, img: "imagenes/comida.png" },
        { id: 2, nombre: "Collar Antipulgas", precio: 45.50, img: "imagenes/collarg.jpg" },
        { id: 3, nombre: "Cepillo de Cerdas", precio: 30.00, img: "imagenes/cepilllo.jpg" },
        { id: 4, nombre: "Juguetes", precio: 15.00, img: "imagenes/jugueteg.jpg" }
    ],
    carrito: [],
    citas: [],
    REGEX_EMAIL: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    REGEX_CELULAR: /^591[67]\d{7}$/
};

function mostrarMensaje(elementId, text, type) {
    const mensaje = document.getElementById(elementId);
    mensaje.textContent = text;
    mensaje.classList.remove('alert-success', 'alert-error', 'alert-info');

    switch (type) {
        case 'success':
            mensaje.classList.add('alert-success');
            mensaje.style.backgroundColor = "#E6F7E6";
            mensaje.style.color = "#1F7A1F";
            break;
        case 'error':
            mensaje.classList.add('alert-error');
            mensaje.style.backgroundColor = "#FBE9E7";
            mensaje.style.color = "#C70039";
            break;
        case 'info':
        default:
            mensaje.classList.add('alert-info');
            mensaje.style.backgroundColor = "#E0F2F1";
            mensaje.style.color = "#004D40";
            break;
    }
}

document.getElementById('form-registro').addEventListener('submit', function(e) {
    e.preventDefault();
    guardarRegistro();
});

function guardarRegistro() {
    const nombreCliente = document.getElementById("reg-nombre").value.trim();
    const nombreMascota = document.getElementById("reg-mascota").value.trim();
    const celular = document.getElementById("reg-celular").value.trim();
    const email = document.getElementById("reg-email").value.trim();

    if (nombreCliente === "" || nombreMascota === "") {
        mostrarMensaje("msg-registro", "Error: Complete todos los campos obligatorios.", "error");
        return;
    }

    if (!estado.REGEX_CELULAR.test(celular)) {
        mostrarMensaje("msg-registro", "Error: Celular inválido. Debe comenzar con 591 y seguir con 6 o 7 (ej. 5917xxxxxxx).", "error");
        return;
    }

    if (!estado.REGEX_EMAIL.test(email)) {
        mostrarMensaje("msg-registro", "Error: Correo electrónico inválido.", "error");
        return;
    }

    const nuevoCliente = {
        cliente: nombreCliente,
        mascota: nombreMascota,
        tipo: document.getElementById("reg-tipo").value
    };

    mostrarMensaje("msg-registro", `🎉 ¡Registro exitoso! Bienvenid@, ${nombreCliente}. Tu paciente ${nombreMascota} ha sido registrado.`, "success");
    document.getElementById('form-registro').reset();
}

function mostrarProductos() {
    const divProductos = document.getElementById("lista-productos");
    divProductos.innerHTML = "";

    estado.productos.forEach(p => {
        let card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${p.img}" alt="${p.nombre}" onerror="this.onerror=null;this.src='img/placeholder.jpg'">
            <div class="product-details">
                <p class="product-name"><strong>${p.nombre}</strong></p>
                <p class="product-price">${p.precio.toFixed(2)} Bs</p>
                <button class="btn-product-add" onclick="agregarAlCarrito(${p.id})"><i class="fas fa-cart-plus"></i> Añadir</button>
            </div>
        `;
        divProductos.appendChild(card);
    });
}

function agregarAlCarrito(id) {
    const p = estado.productos.find(p => p.id === id);
    if (p) {
        estado.carrito.push({ ...p });
        actualizarDisplayCarrito();
        alert(`✔ ${p.nombre} añadido al resumen de compra.`);
    }
}

function actualizarDisplayCarrito() {
    const lista = document.getElementById("items-carrito");
    let total = 0;
    lista.innerHTML = "";

    estado.carrito.forEach((i, idx) => {
        let li = document.createElement("li");
        li.className = "cart-item-detail";
        li.innerHTML = `
            <span>${i.nombre}</span>
            <span class="cart-item-price">${i.precio.toFixed(2)} Bs</span>
            <span class="remove-item" onclick="eliminarDelCarrito(${idx})"><i class="fas fa-trash-alt"></i></span>
        `;
        lista.appendChild(li);
        total += i.precio;
    });

    document.getElementById("total-compra").textContent = total.toFixed(2);
}

function eliminarDelCarrito(idx) {
    estado.carrito.splice(idx, 1);
    actualizarDisplayCarrito();
}

function procesarPago() {
    const totalSpan = document.getElementById("total-compra");
    if (estado.carrito.length === 0) {
        alert("⚠️ Su carrito está vacío. Agregue productos antes de proceder al pago.");
        return;
    }

    alert(`💰 Pago exitoso por un total de ${totalSpan.textContent} Bs. ¡Gracias por su preferencia!`);

    estado.carrito = [];
    actualizarDisplayCarrito();
}

function agendarNuevaCita() {
    const paciente = document.getElementById("cita-paciente").value.trim();
    const fechaHoraInput = document.getElementById("cita-fecha").value;

    if (paciente === "" || fechaHoraInput === "") {
        mostrarMensaje("msg-cita", "Error: Debe ingresar el nombre del paciente y seleccionar la fecha/hora.", "error");
        return;
    }

    const fechaCita = new Date(fechaHoraInput);

    if (fechaCita <= new Date()) {
        mostrarMensaje("msg-cita", "Error: La fecha y hora de la cita deben ser en el futuro.", "error");
        return;
    }

    const servicioSeleccionado = document.getElementById("cita-servicio").value;
    const servicioNombre = servicioSeleccionado.split('(')[0].trim();
    const servicioPrecio = parseFloat(servicioSeleccionado.match(/\((\d+)\sBs/)?.[1] || 0);

    const nuevaCita = {
        paciente,
        servicio: servicioNombre,
        fecha: fechaCita.toLocaleString('es-ES'),
        precio: servicioPrecio
    };
    estado.citas.push(nuevaCita);

    mostrarMensaje("msg-cita", `✅ Cita confirmada para ${nuevaCita.paciente} (${nuevaCita.servicio}) el ${nuevaCita.fecha}. Total: ${nuevaCita.precio} Bs.`, "success");

    document.getElementById("cita-paciente").value = "";
    document.getElementById("cita-fecha").value = "";
}

document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos();
});