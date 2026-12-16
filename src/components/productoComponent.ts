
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
            <article class="producto"
                data-id="${producto.id}"
                role="link"
                tabindex="0"
                aria-label="Ver detalle de ${producto.nombre}"
            >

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

    const tarjetas =
        listaProductos.querySelectorAll<HTMLElement>(".producto");

    tarjetas.forEach(tarjeta => {

        const navegarDetalle = () => {
            const id = tarjeta.dataset.id;
            window.location.href = `/src/pages/producto/detalle.html?id=${id}`;
        };

        tarjeta.addEventListener("click", evento => {

            const objetivo = evento.target as HTMLElement;

            if (objetivo.closest(".btn-agregar")) return;

            navegarDetalle();

        });

        tarjeta.addEventListener("keydown", evento => {

            if (evento.key === "Enter") {
                navegarDetalle();
            }

        });

    });

    const botones =
        listaProductos.querySelectorAll<HTMLButtonElement>(".btn-agregar");

    botones.forEach(boton => {

        boton.addEventListener("click", async evento => {

            evento.stopPropagation();

            const id = Number(boton.dataset.id);

            const producto = productos.find(p => p.id === id);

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