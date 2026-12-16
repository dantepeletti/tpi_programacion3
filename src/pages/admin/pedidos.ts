
import { getPedidos, editarPedido } from "../../services/pedidoService.js";
import { renderPedidosAdmin } from "../../components/pedidoAdminComponent.js";
import { inicializarTema } from "../../utils/tema.js";
import { protegerAdmin } from "../../utils/protegerAdmin.js";

async function iniciarPagina(): Promise<void> {

    if (!protegerAdmin()) return;

    inicializarTema();

    const filtroEstado =
        document.querySelector<HTMLSelectElement>("#filtroEstado");

    const ordenFecha =
        document.querySelector<HTMLSelectElement>("#ordenFecha");

    async function actualizarVista(): Promise<void> {

        const pedidos = await getPedidos();

        const estadoSeleccionado = filtroEstado?.value ?? "TODOS";
        const ordenSeleccionado = ordenFecha?.value ?? "RECIENTES";

        let pedidosFiltrados = [...pedidos];

        // Filtrar por estado
        if (estadoSeleccionado !== "TODOS") {
            pedidosFiltrados = pedidosFiltrados.filter(
                pedido => pedido.estado === estadoSeleccionado
            );
        }

        // Ordenar por fecha
        pedidosFiltrados.sort((a, b) => {

            const fechaA = new Date(a.fecha).getTime();
            const fechaB = new Date(b.fecha).getTime();

            return ordenSeleccionado === "RECIENTES"
                ? fechaB - fechaA
                : fechaA - fechaB;

        });

        renderPedidosAdmin(pedidosFiltrados);

        agregarEventos();

    }

    function agregarEventos(): void {

        document
            .querySelectorAll(".btn-guardar-estado")
            .forEach(boton => {

                boton.addEventListener("click", async () => {

                    const id = Number(boton.getAttribute("data-id"));

                    const pedidos = await getPedidos();

                    const pedido = pedidos.find(
                        pedido => pedido.id === id
                    );

                    if (!pedido) return;

                    const select =
                        document.querySelector<HTMLSelectElement>(
                            `.estado-pedido[data-id="${id}"]`
                        );

                    if (!select) return;

                    pedido.estado = select.value as
                        | "PENDIENTE"
                        | "EN_PREPARACION"
                        | "ENTREGADO";

                    editarPedido(pedido);

                    alert("Estado actualizado.");

                    await actualizarVista();

                });

            });

    }

    // Actualizar la vista al cambiar los filtros
    filtroEstado?.addEventListener("change", actualizarVista);
    ordenFecha?.addEventListener("change", actualizarVista);

    await actualizarVista();
}

iniciarPagina();
