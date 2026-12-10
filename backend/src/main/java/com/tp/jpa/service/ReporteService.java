
package com.tp.jpa.service;

import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.Usuario;
import com.tp.jpa.model.Producto;
import com.tp.jpa.model.enums.EstadoPedido;
import com.tp.jpa.repository.PedidoRepository;
import com.tp.jpa.repository.UsuarioRepository;
import com.tp.jpa.repository.CategoriaRepository;
import java.math.BigDecimal;

import java.util.List;

public class ReporteService {

    private final PedidoRepository pedidoRepo;
    private final UsuarioRepository usuarioRepo;
    private final CategoriaRepository categoriaRepo;

    public ReporteService() {
        this.pedidoRepo = new PedidoRepository();
        this.usuarioRepo = new UsuarioRepository();
        this.categoriaRepo = new CategoriaRepository();
    }

    // 1. BUSCAR PEDIDOS POR ESTADO
    public List<Pedido> buscarPedidosPorEstado(EstadoPedido estado) {

        if (estado == null)
            throw new IllegalArgumentException("El estado es obligatorio");

        return pedidoRepo.buscarPorEstado(estado);
    }

    // 2. BUSCAR PEDIDOS POR USUARIO
    public List<Pedido> buscarPedidosPorUsuario(Long idUsuario) {

        if (idUsuario == null)
            throw new IllegalArgumentException("El ID del usuario es obligatorio");

        Usuario usuario = usuarioRepo.buscarPorId(idUsuario)
                .orElseThrow(() ->
                        new IllegalArgumentException("Usuario no encontrado"));

        if (usuario.isEliminado())
            throw new IllegalArgumentException("El usuario está eliminado");

        return usuarioRepo.buscarPedidosPorUsuario(idUsuario);
    }

    // 3. CALCULAR TOTAL FACTURADO
    public BigDecimal calcularTotalFacturado() {

        List<Pedido> pedidosTerminados =
                pedidoRepo.buscarPorEstado(EstadoPedido.TERMINADO);

        BigDecimal totalFacturado = BigDecimal.ZERO;

        for (Pedido pedido : pedidosTerminados) {
            if (pedido.getTotal() != null) {
                totalFacturado = totalFacturado.add(pedido.getTotal());
            }
        }

        return totalFacturado;
    }

    // 4. BUSCAR PRODUCTOS POR CATEGORÍA
    public List<Producto> buscarProductosPorCategoria(Long idCategoria) {

        if (idCategoria == null) {
            throw new IllegalArgumentException("El ID de la categoría es obligatorio");
        }

        return categoriaRepo.buscarProductosPorCategoria(idCategoria);
    }
}

