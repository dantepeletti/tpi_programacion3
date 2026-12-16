import { getCategorias } from "./services/categoriaService.js";
import { getProductos } from "./services/productoService.js";
import { inicializarUsuarios } from "./services/usuarioService.js";

import { renderCategorias } from "./components/categoriaComponent.js";
import { renderProductos } from "./components/productoComponent.js";

import { inicializarTema } from "./utils/tema.js";
import { renderFooter } from "./components/footerComponent.js";

import {
    getUsuarioLogueado,
    cerrarSesion
} from "./utils/auth.js";

let categoriaSeleccionada: number | null = null;
let textoBusqueda = "";

import type { IProducto } from "./types/IProducto.js";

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

    const botonLogout = document.querySelector<HTMLAnchorElement>("#btn-logout");

    botonLogout?.addEventListener("click", (event) => {

        event.preventDefault();

        cerrarSesion();

        alert("Sesión cerrada correctamente.");

        window.location.href = "/index.html";

    });

}


async function actualizarProductos(): Promise<void> {

    let productos: IProducto[] = await getProductos();

    // Excluir productos no disponibles o eliminados.
    productos = productos.filter(
        producto =>
            producto.disponible &&
            producto.eliminado !== true
    );

    // Filtrar por categoría.
    if (categoriaSeleccionada !== null) {

        productos = productos.filter(
            producto => producto.categoria.id === categoriaSeleccionada
        );

    }

    // Filtrar por búsqueda.
    if (textoBusqueda !== "") {

        productos = productos.filter(
            producto =>
                producto.nombre
                    .toLowerCase()
                    .includes(textoBusqueda.toLowerCase())
        );

    }

    // Ordenar productos.
    const orden = document.querySelector<HTMLSelectElement>(
        "#ordenProductos"
    )?.value ?? "DEFAULT";

    switch (orden) {

        case "NOMBRE_ASC":
            productos.sort((a, b) =>
                a.nombre.localeCompare(b.nombre, "es")
            );
            break;

        case "NOMBRE_DESC":
            productos.sort((a, b) =>
                b.nombre.localeCompare(a.nombre, "es")
            );
            break;

        case "PRECIO_ASC":
            productos.sort((a, b) => a.precio - b.precio);
            break;

        case "PRECIO_DESC":
            productos.sort((a, b) => b.precio - a.precio);
            break;

    }

    renderProductos(productos);

}

async function iniciarAplicacion() {

    renderFooter();
    inicializarTema();

    await inicializarUsuarios();

    configurarNavegacion();

    try {

        const categorias = await getCategorias();

        renderCategorias(
            categorias,
            async (idCategoria) => {

                categoriaSeleccionada = idCategoria;

                // Limpiar la búsqueda anterior.
                textoBusqueda = "";

                const inputBusqueda =
                    document.querySelector<HTMLInputElement>("#busqueda");

                if (inputBusqueda) {
                    inputBusqueda.value = "";
                }

                await actualizarProductos();

            }
        );

        await actualizarProductos();

        const formularioBusqueda =
            document.querySelector<HTMLFormElement>("#formBusqueda");

        const inputBusqueda =
            document.querySelector<HTMLInputElement>("#busqueda");

        formularioBusqueda?.addEventListener("submit", async (event) => {

            event.preventDefault();

            textoBusqueda = inputBusqueda?.value.trim() ?? "";

            await actualizarProductos();

        });

        const selectOrden =
            document.querySelector<HTMLSelectElement>("#ordenProductos");

        selectOrden?.addEventListener("change", actualizarProductos);

    } catch (error) {

        console.error(
            "Error al iniciar la aplicación:",
            error
        );

    }

}

iniciarAplicacion();