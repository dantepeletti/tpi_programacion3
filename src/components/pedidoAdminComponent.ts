import type { IPedido } from "../types/IPedido.js";

export function renderPedidosAdmin(pedidos: IPedido[]): void {
    const contenedor =
        document.querySelector<HTMLDivElement>("#listaPedidos");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    if (pedidos.length === 0) {
        contenedor.innerHTML = "<p>No hay pedidos que coincidan con los filtros seleccionados.</p>";
        return;
    }

    pedidos.forEach(pedido => {
        const productosHTML = pedido.detalles.map(detalle => `
            <div class="producto-pedido">
                <span>
                    ${detalle.producto.nombre}
                    <strong>x${detalle.cantidad}</strong>
                </span>
                <span>$${detalle.subtotal}</span>
            </div>
        `).join("");

        contenedor.innerHTML += `
            <article class="pedido-admin">

                <div class="pedido-header">
                    <h3>Pedido #${pedido.id}</h3>
                    <span class="pedido-total">$${pedido.total}</span>
                </div>

                <div class="pedido-datos">
                    <p>
                        <strong>Cliente:</strong>
                        ${pedido.usuarioDto.nombre}
                        ${pedido.usuarioDto.apellido}
                    </p>

                    <p>
                        <strong>Fecha:</strong>
                        ${new Date(pedido.fecha).toLocaleString("es-AR")}
                    </p>

                    <p>
                        <strong>Forma de pago:</strong>
                        ${pedido.formaPago}
                    </p>
                </div>

                <div class="pedido-detalles">
                    <h4>Productos</h4>
                    ${productosHTML}
                </div>

                <div class="pedido-acciones">
                    <label for="estado-${pedido.id}">Estado del pedido</label>

                    <select
                        id="estado-${pedido.id}"
                        class="estado-pedido"
                        data-id="${pedido.id}">

                        <option value="PENDIENTE"
                            ${pedido.estado === "PENDIENTE" ? "selected" : ""}>
                            Pendiente
                        </option>

                        <option value="EN_PREPARACION"
                            ${pedido.estado === "EN_PREPARACION" ? "selected" : ""}>
                            En preparación
                        </option>

                        <option value="ENTREGADO"
                            ${pedido.estado === "ENTREGADO" ? "selected" : ""}>
                            Entregado
                        </option>
                    </select>

                    <button
                        class="btn-guardar-estado"
                        data-id="${pedido.id}">
                        Guardar estado
                    </button>
                </div>

            </article>
        `;
    });
}
