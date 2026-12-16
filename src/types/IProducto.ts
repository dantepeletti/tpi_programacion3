import type { ICategoria } from "./ICategoria.js";

export interface IProducto {
    id: number;
    nombre: string;
    precio: number;
    descripcion: string;
    stock: number;
    imagen: string;
    disponible: boolean;
    eliminado?: boolean;
    categoria: ICategoria;
}