import {
    obtenerCarrito,
    obtenerTotalCarrito,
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

inicializarTema();

const contenedor =
    document.querySelector<HTMLDivElement>("#detallePedido");

const carrito = obtenerCarrito();

if (contenedor) {


    let total = 0;

    carrito.forEach(item => {

        const subtotal =
            item.producto.precio * item.cantidad;

        total += subtotal;

        contenedor.innerHTML += `
            <article class="detalle-item">
                <h3>${item.producto.nombre}</h3>
                <p>Cantidad: ${item.cantidad}</p>
                <p>Precio unitario: $${item.producto.precio}</p>
                <p>Subtotal: $${subtotal}</p>
            </article>
        `;

    });

    contenedor.innerHTML += `<hr><h2>Total: $${total}</h2>`;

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

        // Verificar disponibilidad de todos los productos.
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

        // Descontar el stock de los productos.
        for (const item of carrito) {

            const productoActual =
                productos.find(
                    producto => producto.id === item.producto.id
                );

            if (productoActual) {

                productoActual.stock -= item.cantidad;

            }

        }

        // Guardar los productos actualizados.
        guardarProductos(productos);

        const pedido: IPedido = {

            id: Date.now(),

            fecha: new Date().toISOString(),

            estado: "PENDIENTE",

            total: obtenerTotalCarrito(),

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
