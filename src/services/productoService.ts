import type { IProducto } from "../types/IProducto.js";
import { guardarDatos, obtenerDatos } from "../utils/localStorage.js";

const PRODUCTOS_KEY = "productos";
const PRODUCTOS_MIGRACION_KEY = "productos_migracion_v1";

export async function getProductos(): Promise<IProducto[]> {

    const productosStorage =
        obtenerDatos<IProducto[]>(PRODUCTOS_KEY);

    const migracionRealizada =
        obtenerDatos<boolean>(PRODUCTOS_MIGRACION_KEY);

    if (productosStorage && migracionRealizada) {

        return productosStorage;

    }

    const response =
        await fetch("/data/productos.json");

    if (!response.ok) {

        throw new Error(
            "No se pudieron cargar los productos."
        );

    }

    const productosJSON: IProducto[] =
        await response.json();

    // Primera carga: guardar directamente los productos del JSON.
    if (!productosStorage) {

        guardarProductos(productosJSON);

        guardarDatos(
            PRODUCTOS_MIGRACION_KEY,
            true
        );

        return productosJSON;

    }

    // Migración única: incorporar productos faltantes sin sobrescribir
    // los productos existentes ni recuperar los que se eliminen después.
    const idsExistentes =
        new Set(productosStorage.map(producto => producto.id));

    const productosFaltantes =
        productosJSON.filter(
            producto => !idsExistentes.has(producto.id)
        );

    const productosActualizados = [
        ...productosStorage,
        ...productosFaltantes
    ];

    guardarProductos(productosActualizados);

    guardarDatos(
        PRODUCTOS_MIGRACION_KEY,
        true
    );

    return productosActualizados;

}

export async function obtenerProductosAdmin(): Promise<IProducto[]> {

    return await getProductos();

}

export function guardarProductos(productos: IProducto[]): void {

    guardarDatos(
        PRODUCTOS_KEY,
        productos
    );

}

export async function eliminarProducto(id: number): Promise<void> {

    const productos =
        await obtenerProductosAdmin();

    const nuevosProductos =
        productos.filter(
            producto => producto.id !== id
        );

    guardarProductos(nuevosProductos);

}

export async function agregarProducto(producto: IProducto): Promise<void> {

    const productos =
        await obtenerProductosAdmin();

    productos.push(producto);

    guardarProductos(productos);

}

export async function editarProducto(productoEditado: IProducto): Promise<void> {

    const productos =
        await obtenerProductosAdmin();

    const indice =
        productos.findIndex(
            producto => producto.id === productoEditado.id
        );

    if (indice === -1) {

        return;

    }

    productos[indice] = productoEditado;

    guardarProductos(productos);

}
