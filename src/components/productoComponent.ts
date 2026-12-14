
import type { IProducto } from "../types/IProducto.js";

import {
    agregarProductoAlCarrito
} from "../services/carritoService.js";

import {
    getUsuarioLogueado
} from "../utils/auth.js";

export function renderProductos(productos: IProducto[]): void {

    const listaProductos =
        document.querySelector<HTMLElement>("#listaProductos");

    if (!listaProductos) return;

    const usuario = getUsuarioLogueado();
    const puedeComprar =
        usuario !== null && usuario.rol !== "ADMIN";

    listaProductos.innerHTML = "";

    productos.forEach(producto => {

        const sinStock =
            !producto.disponible || producto.stock <= 0;

        listaProductos.innerHTML += `
            <article class="producto">

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                >

                <h3>${producto.nombre}</h3>

                <p class="descripcion">
                    ${producto.descripcion}
                </p>

                <p class="precio">
                    $${producto.precio}
                </p>

                ${puedeComprar ? `
                    <button
                        class="btn-agregar"
                        data-id="${producto.id}"
                        ${sinStock ? "disabled" : ""}
                    >
                        ${sinStock ? "Sin stock" : "Agregar al carrito"}
                    </button>
                ` : ""}

            </article>
        `;

    });

    const botones =
        document.querySelectorAll<HTMLButtonElement>(".btn-agregar");

    botones.forEach(boton => {

        boton.addEventListener("click", async () => {

            const id = Number(
                boton.getAttribute("data-id")
            );

            const producto = productos.find(
                p => p.id === id
            );

            if (!producto) return;

            const mensaje =
                await agregarProductoAlCarrito(producto);

            if (mensaje) {
                alert(mensaje);
                return;
            }

            alert("Producto agregado al carrito.");

        });

    });

}