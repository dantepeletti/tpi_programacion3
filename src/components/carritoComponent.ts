import type { ICarritoItem } from "../types/ICarritoItem.js";

export function renderCarrito(carrito: ICarritoItem[]): void {

    const contenedor =
        document.querySelector<HTMLElement>("#contenedor-carrito");

    if (!contenedor) return;

    contenedor.innerHTML = "";

carrito.forEach(item => {

    contenedor.innerHTML += `
        <article class="card-carrito">

            <img
                src="${item.producto.imagen}"
                alt="${item.producto.nombre}"
            >

            <div class="carrito-info">

                <h3>${item.producto.nombre}</h3>

                <p class="descripcion">
                    ${item.producto.descripcion}
                </p>

                <p class="carrito-precio">
                    $${item.producto.precio}
                </p>

                <p class="carrito-cantidad">
                    Cantidad: ${item.cantidad}
                </p>

                <div class="acciones-carrito">

                    <button
                        class="btn-sumar"
                        data-id="${item.producto.id}">
                        +
                    </button>

                    <button
                        class="btn-restar"
                        data-id="${item.producto.id}">
                        -
                    </button>

                    <button
                        class="btn-eliminar"
                        data-id="${item.producto.id}">
                        Eliminar
                    </button>

                </div>

            </div>

        </article>
    `;

});

}