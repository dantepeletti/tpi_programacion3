
import type { IProducto } from "../types/IProducto.js";
import { guardarDatos, obtenerDatos } from "../utils/localStorage.js";

const PRODUCTOS_KEY = "productos";

export async function getProductos(): Promise<IProducto[]> {

    const productosStorage =
        obtenerDatos<IProducto[]>(PRODUCTOS_KEY);

    if (productosStorage) {

        return productosStorage;

    }

    const response =
        await fetch("/data/productos.json");

    if (!response.ok) {

        throw new Error(
            "No se pudieron cargar los productos."
        );

    }

    const productos: IProducto[] =
        await response.json();

    guardarProductos(productos);

    return productos;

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
