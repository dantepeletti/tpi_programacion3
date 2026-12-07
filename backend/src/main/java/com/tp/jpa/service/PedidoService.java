package com.tp.jpa.service;

import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.Producto;
import com.tp.jpa.model.Usuario;
import com.tp.jpa.model.enums.FormaPago;
import com.tp.jpa.util.JPAUtil;
import com.tp.jpa.repository.*;

import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;

import java.util.Map;

public class PedidoService {

    private final PedidoRepository pedidoRepo;
    private final ProductoRepository productoRepo;
    private final UsuarioRepository usuarioRepo;

    public PedidoService() {
        this.pedidoRepo = new PedidoRepository();
        this.productoRepo = new ProductoRepository();
        this.usuarioRepo = new UsuarioRepository();
    }

    public Pedido crearPedido(Long idUsuario, Map<Long, Integer> productos,
                              FormaPago formaPago) {

        if (idUsuario == null)
            throw new IllegalArgumentException("El usuario es obligatorio");

        if (productos == null || productos.isEmpty())
            throw new IllegalArgumentException("El pedido debe contener productos");

        if (formaPago == null)
            throw new IllegalArgumentException("La forma de pago es obligatoria");

        EntityManager em = JPAUtil.getEntityManagerFactory().createEntityManager();
        EntityTransaction tx = em.getTransaction();

        try {
            tx.begin();

            // 1. BUSCAR USUARIO
            Usuario usuario = em.find(Usuario.class, idUsuario);

            if (usuario == null || usuario.isEliminado())
                throw new IllegalArgumentException("Usuario no encontrado o eliminado");

            // 2. CREAR PEDIDO
            Pedido pedido = Pedido.builder()
                    .formaPago(formaPago)
                    .build();

            // 3. VALIDAR PRODUCTOS Y DESCONTAR STOCK
            for (Map.Entry<Long, Integer> entrada : productos.entrySet()) {

                Long idProducto = entrada.getKey();
                Integer cantidad = entrada.getValue();

                if (idProducto == null)
                    throw new IllegalArgumentException("ID de producto inválido");

                if (cantidad == null || cantidad <= 0)
                    throw new IllegalArgumentException("La cantidad debe ser mayor que cero");

                Producto producto = em.find(Producto.class, idProducto);

                if (producto == null || producto.isEliminado())
                    throw new IllegalArgumentException("Producto no encontrado");

                if (!Boolean.TRUE.equals(producto.getDisponible()))
                    throw new IllegalArgumentException("El producto no está disponible: " + producto.getNombre());

                if (producto.getStock() < cantidad)
                    throw new IllegalArgumentException("Stock insuficiente para: " + producto.getNombre());

                // Agregar detalle y calcular subtotal.
                pedido.addDetallePedido(cantidad, producto);

                // Descontar stock.
                producto.setStock(producto.getStock() - cantidad);
            }

            // 4. ASOCIAR PEDIDO AL USUARIO
            usuario.addPedido(pedido);

            // 5. GUARDAR PEDIDO
            em.persist(pedido);

            tx.commit();

            return pedido;

        } catch (RuntimeException e) {

            if (tx.isActive())
                tx.rollback();

            throw e;

        } finally {
            em.close();
        }
    }
}