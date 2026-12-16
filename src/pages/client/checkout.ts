import {
    obtenerCarrito,
    vaciarCarrito
} from "../../services/carritoService.js";

import {
    guardarPedido
} from "../../services/pedidoService.js";

import {
    obtenerProductosAdmin,
    guardarProductos
} from "../../services/productoService.js";

import {
    obtenerDatos
} from "../../utils/localStorage.js";

import { inicializarTema } from "../../utils/tema.js";

import type { IPedido } from "../../types/IPedido.js";
import type { IUser } from "../../types/IUser.js";
import type { FormaPago } from "../../types/FormaPago.js";

const COSTO_ENVIO = 4000;

inicializarTema();

const contenedor =
    document.querySelector<HTMLDivElement>("#detallePedido");

const inputTelefono =
    document.querySelector<HTMLInputElement>("#telefonoContacto");

const carrito = obtenerCarrito();

const usuario =
    obtenerDatos<IUser>("userData");

// Completar teléfono con el registrado en la cuenta.
if (inputTelefono && usuario?.celular) {
    inputTelefono.value = usuario.celular;
}

// Mostrar resumen del pedido.
if (contenedor) {

    const subtotal = carrito.reduce(
        (total, item) =>
            total + item.producto.precio * item.cantidad,
        0
    );

    carrito.forEach(item => {

        const subtotalItem =
            item.producto.precio * item.cantidad;

        contenedor.innerHTML += `
            <article class="detalle-item">
                <h3>${item.producto.nombre}</h3>
                <p>Cantidad: ${item.cantidad}</p>
                <p>Precio unitario: $${item.producto.precio}</p>
                <p>Subtotal: $${subtotalItem}</p>
            </article>
        `;

    });

    contenedor.innerHTML += `
        <hr>
        <div class="checkout-totales">
            <p>Subtotal de productos: $${subtotal}</p>
            <p>Costo de envío: $${COSTO_ENVIO}</p>
            <h2>Total: $${subtotal + COSTO_ENVIO}</h2>
        </div>
    `;
}

const botonConfirmar =
    document.querySelector<HTMLButtonElement>("#btnConfirmar");

botonConfirmar?.addEventListener("click", async () => {

    const usuario =
        obtenerDatos<IUser>("userData");

    if (!usuario) {

        alert("Debe iniciar sesión.");

        window.location.href =
            "/src/pages/auth/login.html";

        return;
    }

    if (carrito.length === 0) {

        alert("El carrito está vacío.");

        return;
    }

    const telefonoContacto = inputTelefono?.value.trim() ?? "";

    const telefonoLimpio = telefonoContacto.replace(/[\s()+.-]/g, "");

    if (!/^\d{8,15}$/.test(telefonoLimpio)) {

        alert("Ingrese un teléfono válido (entre 8 y 15 dígitos).");

        inputTelefono?.focus();

        return;
    }

    const selectFormaPago =
        document.querySelector<HTMLSelectElement>("#formaPago");

    if (!selectFormaPago || !selectFormaPago.value) {

        alert("Seleccione una forma de pago.");

        return;
    }

    const formaPago: FormaPago =
        selectFormaPago.value as FormaPago;

    try {

        const productos =
            await obtenerProductosAdmin();

        // Verificar disponibilidad y stock.
        for (const item of carrito) {

            const productoActual =
                productos.find(
                    producto => producto.id === item.producto.id
                );

            if (!productoActual) {

                alert(
                    `El producto ${item.producto.nombre} ya no está disponible.`
                );

                return;
            }

            if (
                !productoActual.disponible ||
                productoActual.stock < item.cantidad
            ) {

                alert(
                    `Stock insuficiente para ${productoActual.nombre}. Stock disponible: ${productoActual.stock}.`
                );

                return;
            }
        }

        // Calcular importes antes de confirmar.
        const subtotal = carrito.reduce(
            (total, item) =>
                total + item.producto.precio * item.cantidad,
            0
        );

        const total = subtotal + COSTO_ENVIO;

        // Descontar stock.
        for (const item of carrito) {

            const productoActual =
                productos.find(
                    producto => producto.id === item.producto.id
                );

            if (productoActual) {
                productoActual.stock -= item.cantidad;
            }
        }

        guardarProductos(productos);

        const pedido: IPedido = {

            id: Date.now(),

            fecha: new Date().toISOString(),

            estado: "PENDIENTE",

            total,

            costoEnvio: COSTO_ENVIO,

            telefonoContacto,

            formaPago,

            detalles: carrito.map(item => ({

                cantidad: item.cantidad,

                subtotal:
                    item.producto.precio * item.cantidad,

                producto: item.producto

            })),

            usuarioDto: {

                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                mail: usuario.mail,
                celular: usuario.celular,
                rol: usuario.rol

            }
        };

        guardarPedido(pedido);

        vaciarCarrito();

        alert("Pedido realizado correctamente.");

        window.location.href =
            "/src/pages/client/pedidos.html";

    } catch (error) {

        console.error(
            "Error al confirmar el pedido:",
            error
        );

        alert(
            "Ocurrió un error al procesar el pedido."
        );
    }
});
