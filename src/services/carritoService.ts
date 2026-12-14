
import type { IProducto } from "../types/IProducto.js";
import type { ICarritoItem } from "../types/ICarritoItem.js";

import {
    guardarDatos,
    obtenerDatos
} from "../utils/localStorage.js";

import {
    obtenerProductosAdmin
} from "./productoService.js";

const CARRITO_KEY = "carrito";

export function obtenerCarrito(): ICarritoItem[] {

    return obtenerDatos<ICarritoItem[]>(CARRITO_KEY) ?? [];

}

export async function agregarProductoAlCarrito(
    producto: IProducto
): Promise<string | null> {

    const productos = await obtenerProductosAdmin();

    const productoActual = productos.find(
        p => p.id === producto.id
    );

    if (!productoActual || !productoActual.disponible) {

        return "Este producto no está disponible.";

    }

    if (productoActual.stock <= 0) {

        return "Este producto no tiene stock disponible.";

    }

    const carrito = obtenerCarrito();

    const itemExistente = carrito.find(
        item => item.producto.id === producto.id
    );

    if (itemExistente) {

        if (itemExistente.cantidad >= productoActual.stock) {

            return `Stock máximo disponible: ${productoActual.stock}.`;

        }

        itemExistente.cantidad++;

        itemExistente.producto = productoActual;

    } else {

        carrito.push({
            producto: productoActual,
            cantidad: 1
        });

    }

    guardarDatos(CARRITO_KEY, carrito);

    return null;

}

export function obtenerTotalCarrito(): number {

    const carrito = obtenerCarrito();

    return carrito.reduce(
        (total, item) =>
            total + item.producto.precio * item.cantidad,
        0
    );

}

export async function aumentarCantidad(
    idProducto: number
): Promise<string | null> {

    const productos = await obtenerProductosAdmin();

    const productoActual = productos.find(
        producto => producto.id === idProducto
    );

    if (!productoActual || !productoActual.disponible) {

        return "Este producto ya no está disponible.";

    }

    const carrito = obtenerCarrito();

    const item = carrito.find(
        item => item.producto.id === idProducto
    );

    if (!item) {

        return "El producto no se encuentra en el carrito.";

    }

    if (item.cantidad >= productoActual.stock) {

        return `No hay más unidades disponibles. Stock: ${productoActual.stock}.`;

    }

    item.cantidad++;

    item.producto = productoActual;

    guardarDatos(CARRITO_KEY, carrito);

    return null;

}

export function disminuirCantidad(idProducto: number): void {

    let carrito = obtenerCarrito();

    const item = carrito.find(
        item => item.producto.id === idProducto
    );

    if (item) {

        item.cantidad--;

        if (item.cantidad <= 0) {

            carrito = carrito.filter(
                item => item.producto.id !== idProducto
            );

        }

    }

    guardarDatos(CARRITO_KEY, carrito);

}

export function eliminarProducto(idProducto: number): void {

    const carrito = obtenerCarrito().filter(
        item => item.producto.id !== idProducto
    );

    guardarDatos(CARRITO_KEY, carrito);

}

export function vaciarCarrito(): void {

    guardarDatos(CARRITO_KEY, []);

}