import type { IProducto } from "../types/IProducto.js";
import { guardarDatos, obtenerDatos } from "../utils/localStorage.js";

const PRODUCTOS_KEY = "productos";
const PRODUCTOS_JSON_IDS_KEY = "productos_json_ids_v1";

export async function getProductos(): Promise<IProducto[]> {

    const productosStorage =
        obtenerDatos<IProducto[]>(PRODUCTOS_KEY);

    let response: Response;

    try {

        response = await fetch("/data/productos.json");

    } catch (error) {

        if (productosStorage) {

            return productosStorage;

        }

        throw error;

    }

    if (!response.ok) {

        if (productosStorage) {

            return productosStorage;

        }

        throw new Error(
            "No se pudieron cargar los productos."
        );

    }

    const productosJSON: IProducto[] =
        await response.json();

    // Primera carga: guardar los productos iniciales y registrar sus IDs.
    if (!productosStorage) {

        guardarProductos(productosJSON);

        guardarDatos(
            PRODUCTOS_JSON_IDS_KEY,
            productosJSON.map(producto => producto.id)
        );

        return productosJSON;

    }

    // Registrar qué IDs del JSON ya fueron incorporados alguna vez.
    // Así, los productos eliminados por el administrador no se recuperan.
    const idsRegistrados =
        obtenerDatos<number[]>(PRODUCTOS_JSON_IDS_KEY) ?? [];

    const idsRegistradosSet =
        new Set(idsRegistrados);

    const idsExistentes =
        new Set(productosStorage.map(producto => producto.id));

    // Incorporar solamente productos nuevos del JSON.
    const productosNuevos =
        productosJSON.filter(
            producto =>
                !idsRegistradosSet.has(producto.id) &&
                !idsExistentes.has(producto.id)
        );

    if (productosNuevos.length > 0) {

        guardarProductos([
            ...productosStorage,
            ...productosNuevos
        ]);

    }

    // Actualizar el registro incluso si algunos productos ya estaban guardados.
    const idsActualizados = [
        ...new Set([
            ...idsRegistrados,
            ...productosJSON.map(producto => producto.id)
        ])
    ];

    guardarDatos(
        PRODUCTOS_JSON_IDS_KEY,
        idsActualizados
    );

    return [
        ...productosStorage,
        ...productosNuevos
    ];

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
