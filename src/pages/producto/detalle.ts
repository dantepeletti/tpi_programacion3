
import type { IProducto } from "../../types/IProducto.js";

import { getProductos } from "../../services/productoService.js";
import { agregarProductoAlCarrito } from "../../services/carritoService.js";

import {
    getUsuarioLogueado,
    cerrarSesion
} from "../../utils/auth.js";

import { inicializarTema } from "../../utils/tema.js";
import { renderFooter } from "../../components/footerComponent.js";

// Configurar navegación según la sesión.
function configurarNavegacion(): void {

    const usuario = getUsuarioLogueado();

    const navLogin = document.querySelector<HTMLElement>("#nav-login");
    const navRegistro = document.querySelector<HTMLElement>("#nav-registro");
    const navCarrito = document.querySelector<HTMLElement>("#nav-carrito");
    const navPedidos = document.querySelector<HTMLElement>("#nav-pedidos");
    const navAdmin = document.querySelector<HTMLElement>("#nav-admin");
    const navLogout = document.querySelector<HTMLElement>("#nav-logout");

    if (navLogin) navLogin.hidden = usuario !== null;
    if (navRegistro) navRegistro.hidden = usuario !== null;

    if (navCarrito) navCarrito.hidden = usuario === null || usuario.rol === "ADMIN";
    if (navPedidos) navPedidos.hidden = usuario === null || usuario.rol === "ADMIN";

    if (navAdmin) navAdmin.hidden = usuario?.rol !== "ADMIN";
    if (navLogout) navLogout.hidden = usuario === null;

    const botonLogout =
        document.querySelector<HTMLAnchorElement>("#btn-logout");

    botonLogout?.addEventListener("click", event => {

        event.preventDefault();

        cerrarSesion();

        alert("Sesión cerrada correctamente.");

        window.location.href = "/index.html";

    });
}

// Renderizar información del producto.
function renderDetalle(producto: IProducto): void {

    const contenedor =
        document.querySelector<HTMLElement>("#detalleProducto");

    if (!contenedor) return;

    const usuario = getUsuarioLogueado();

    const puedeComprar =
        usuario !== null && usuario.rol !== "ADMIN";

    const sinStock =
        !producto.disponible || producto.stock <= 0;

    contenedor.innerHTML = `
        <article class="detalle-producto">

            <div class="detalle-imagen">
                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                >
            </div>

            <div class="detalle-informacion">

                <span class="detalle-categoria">
                    ${producto.categoria?.nombre ?? "Sin categoría"}
                </span>

                <h1>${producto.nombre}</h1>

                <p class="detalle-descripcion">
                    ${producto.descripcion}
                </p>

                <p class="detalle-precio">
                    $${producto.precio}
                </p>

                <p class="detalle-stock ${sinStock ? "sin-stock" : ""}">
                    ${sinStock
                        ? "Producto sin stock"
                        : `Disponibles: ${producto.stock} unidades`}
                </p>

                ${puedeComprar ? `
                    <div class="detalle-compra">

                        <label for="cantidadProducto">
                            Cantidad:
                        </label>

                        <input
                            type="number"
                            id="cantidadProducto"
                            min="1"
                            max="${producto.stock}"
                            value="1"
                            ${sinStock ? "disabled" : ""}
                        >

                        <button
                            type="button"
                            id="btnDetalleAgregar"
                            ${sinStock ? "disabled" : ""}
                        >
                            ${sinStock ? "Sin stock" : "Agregar al carrito"}
                        </button>

                    </div>
                ` : usuario === null ? `
                    <p>
                        <a href="/src/pages/auth/login.html">
                            Iniciá sesión
                        </a>
                        para realizar una compra.
                    </p>
                ` : ""}

            </div>

        </article>
    `;

    const botonAgregar =
        document.querySelector<HTMLButtonElement>("#btnDetalleAgregar");

    const inputCantidad =
        document.querySelector<HTMLInputElement>("#cantidadProducto");

    botonAgregar?.addEventListener("click", async () => {

        const cantidad = Number(inputCantidad?.value);

        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            alert("Ingresá una cantidad válida.");
            return;
        }

        const mensaje = await agregarProductoAlCarrito(
            producto,
            cantidad
        );

        if (mensaje) {
            alert(mensaje);
            return;
        }

        alert("Producto agregado al carrito.");

    });

}

async function iniciarDetalle(): Promise<void> {

    renderFooter();
    inicializarTema();
    configurarNavegacion();

    const contenedor =
        document.querySelector<HTMLElement>("#detalleProducto");

    try {

        const parametros = new URLSearchParams(window.location.search);
        const id = Number(parametros.get("id"));

        if (!id || !Number.isInteger(id)) {
            throw new Error("Identificador de producto inválido.");
        }

        const productos = await getProductos();

        const producto = productos.find(p => p.id === id);

        if (!producto) {
            throw new Error("No se encontró el producto solicitado.");
        }

        renderDetalle(producto);

    } catch (error) {

        console.error("Error al cargar el detalle:", error);

        if (contenedor) {
            contenedor.innerHTML = `
                <p class="detalle-error">
                    No se pudo cargar el producto.
                </p>
                <a href="/index.html">Volver al catálogo</a>
            `;
        }

    }

}

iniciarDetalle();