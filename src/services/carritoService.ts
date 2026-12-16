import type { IProducto } from "../types/IProducto.js";
import type { ICarritoItem } from "../types/ICarritoItem.js";
import type { IUser } from "../types/IUser.js";

import { guardarDatos, obtenerDatos, getUser } from "../utils/localStorage.js";
import { obtenerProductosAdmin } from "./productoService.js";

function obtenerClaveCarrito(): string {
    const usuario: IUser | null = getUser();

    if (!usuario) {
        throw new Error("Debés iniciar sesión para utilizar el carrito.");
    }

    return `carrito_${usuario.id}`;
}

export function obtenerCarrito(): ICarritoItem[] {
    return obtenerDatos<ICarritoItem[]>(obtenerClaveCarrito()) ?? [];
}

export async function agregarProductoAlCarrito(
    producto: IProducto,
    cantidad: number = 1
): Promise<string | null> {

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return "La cantidad seleccionada no es válida.";
    }

    const productos = await obtenerProductosAdmin();
    const productoActual = productos.find(p => p.id === producto.id);

    if (!productoActual || !productoActual.disponible) {
        return "Este producto no está disponible.";
    }

    if (productoActual.stock <= 0) {
        return "Este producto no tiene stock disponible.";
    }

    const clave = obtenerClaveCarrito();
    const carrito = obtenerDatos<ICarritoItem[]>(clave) ?? [];

    const itemExistente = carrito.find(
        item => item.producto.id === producto.id
    );

    const cantidadActual = itemExistente?.cantidad ?? 0;

    if (cantidadActual + cantidad > productoActual.stock) {
        return `Stock máximo disponible: ${productoActual.stock}.`;
    }

    if (itemExistente) {
        itemExistente.cantidad += cantidad;
        itemExistente.producto = productoActual;
    } else {
        carrito.push({
            producto: productoActual,
            cantidad
        });
    }

    guardarDatos(clave, carrito);

    return null;
}

export function obtenerTotalCarrito(): number {
    const carrito = obtenerCarrito();

    return carrito.reduce(
        (total, item) => total + item.producto.precio * item.cantidad,
        0
    );
}

export async function aumentarCantidad(idProducto: number): Promise<string | null> {
    const productos = await obtenerProductosAdmin();
    const productoActual = productos.find(p => p.id === idProducto);

    if (!productoActual || !productoActual.disponible) {
        return "Este producto ya no está disponible.";
    }

    const clave = obtenerClaveCarrito();
    const carrito = obtenerDatos<ICarritoItem[]>(clave) ?? [];
    const item = carrito.find(item => item.producto.id === idProducto);

    if (!item) return "El producto no se encuentra en el carrito.";

    if (item.cantidad >= productoActual.stock) {
        return `No hay más unidades disponibles. Stock: ${productoActual.stock}.`;
    }

    item.cantidad++;
    item.producto = productoActual;

    guardarDatos(clave, carrito);
    return null;
}

export function disminuirCantidad(idProducto: number): void {
    const clave = obtenerClaveCarrito();
    let carrito = obtenerDatos<ICarritoItem[]>(clave) ?? [];

    const item = carrito.find(item => item.producto.id === idProducto);

    if (item) {
        item.cantidad--;

        if (item.cantidad <= 0) {
            carrito = carrito.filter(item => item.producto.id !== idProducto);
        }
    }

    guardarDatos(clave, carrito);
}

export function eliminarProducto(idProducto: number): void {
    const clave = obtenerClaveCarrito();
    const carrito = obtenerDatos<ICarritoItem[]>(clave) ?? [];

    guardarDatos(
        clave,
        carrito.filter(item => item.producto.id !== idProducto)
    );
}

export function vaciarCarrito(): void {
    guardarDatos(obtenerClaveCarrito(), []);
}