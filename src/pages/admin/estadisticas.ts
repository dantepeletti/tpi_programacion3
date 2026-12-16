
import Chart from "chart.js/auto";

import type { IPedido } from "../../types/IPedido.js";
import type { IProducto } from "../../types/IProducto.js";
import type { ICategoria } from "../../types/ICategoria.js";

import { getProductos } from "../../services/productoService.js";
import { getCategorias } from "../../services/categoriaService.js";

let graficoPedidos: Chart | null = null;
let graficoCategorias: Chart | null = null;

export async function inicializarEstadisticas(
    pedidos: IPedido[]
): Promise<void> {

    const [productos, categorias] = await Promise.all([
        getProductos(),
        getCategorias()
    ]);

    // Actualizar tarjetas estadísticas

    actualizarValor("totalCategorias", categorias.length);
    actualizarValor("totalProductos", productos.length);
    actualizarValor("totalPedidos", pedidos.length);

    const disponibles = productos.filter(
        producto => producto.disponible && producto.stock > 0
    );

    actualizarValor("productosDisponibles", disponibles.length);

    // Generar gráficos

    generarGraficoPedidos(pedidos);
    generarGraficoCategorias(productos, categorias);

}

function actualizarValor(
    id: string,
    valor: number
): void {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor.toString();
    }

}

function generarGraficoPedidos(
    pedidos: IPedido[]
): void {

    const canvas = document.getElementById(
        "graficoPedidos"
    ) as HTMLCanvasElement | null;

    if (!canvas) return;

    const estados = new Map<string, number>();

    pedidos.forEach(pedido => {

        const estado = String(pedido.estado);

        estados.set(
            estado,
            (estados.get(estado) ?? 0) + 1
        );

    });

    const labels = Array.from(estados.keys()).map(
        estado => estado.replaceAll("_", " ")
    );

    const valores = Array.from(estados.values());

    graficoPedidos?.destroy();

    graficoPedidos = new Chart(canvas, {
        type: "doughnut",

        data: {
            labels,
            datasets: [{
                data: valores,
                backgroundColor: [
                    "#ff761a",
                    "#3498db",
                    "#2ecc71",
                    "#e74c3c",
                    "#9b59b6"
                ],
                borderWidth: 0
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });

}

function generarGraficoCategorias(
    productos: IProducto[],
    categorias: ICategoria[]
): void {

    const canvas = document.getElementById(
        "graficoCategorias"
    ) as HTMLCanvasElement | null;

    if (!canvas) return;

    const cantidades = categorias.map(categoria => {

        return productos.filter(
            producto => producto.categoria?.id === categoria.id
        ).length;

    });

    graficoCategorias?.destroy();

    graficoCategorias = new Chart(canvas, {
        type: "bar",

        data: {
            labels: categorias.map(categoria => categoria.nombre),

            datasets: [{
                label: "Productos",
                data: cantidades,
                backgroundColor: "#ff761a",
                borderRadius: 6
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            },

            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            }
        }
    });

}
