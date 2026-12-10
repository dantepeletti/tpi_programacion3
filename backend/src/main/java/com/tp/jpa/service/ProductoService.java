package com.tp.jpa.service;

import com.tp.jpa.model.Producto;
import com.tp.jpa.repository.ProductoRepository;

import java.util.List;

import java.math.BigDecimal;

public class ProductoService {

    private final ProductoRepository productoRepo;

    public ProductoService() {
        this.productoRepo = new ProductoRepository();
    }

    public Producto registrar(
            String nombre,
            BigDecimal precio,
            String descripcion,
            Integer stock,
            String imagen,
            Boolean disponible
    ) {
        validarProducto(nombre, precio, stock);

        Producto producto = Producto.builder()
                .nombre(nombre.trim())
                .precio(precio)
                .descripcion(descripcion)
                .stock(stock)
                .imagen(imagen)
                .disponible(disponible)
                .build();

        return productoRepo.guardar(producto);
    }

    private void validarProducto(String nombre, BigDecimal precio, Integer stock) {
        if (nombre == null || nombre.trim().isEmpty()) {
            throw new IllegalArgumentException("El nombre del producto no puede estar vacío");
        }

        if (nombre.trim().length() > 100) {
            throw new IllegalArgumentException("El nombre no puede superar los 100 caracteres");
        }

        if (precio == null || precio.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("El precio debe ser mayor que cero");
        }

        if (stock == null || stock < 0) {
            throw new IllegalArgumentException("El stock no puede ser negativo");
        }
    }

    public Producto modificar(
            Long id,
            String nombre,
            BigDecimal precio,
            String descripcion,
            Integer stock,
            String imagen,
            Boolean disponible
    ) {
        validarProducto(nombre, precio, stock);

        Producto producto = productoRepo.buscarPorId(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Producto no encontrado"));

        if (producto.isEliminado()) {
            throw new IllegalArgumentException(
                    "No se puede modificar un producto eliminado");
        }

        producto.setNombre(nombre.trim());
        producto.setPrecio(precio);
        producto.setDescripcion(descripcion);
        producto.setStock(stock);
        producto.setImagen(imagen);
        producto.setDisponible(disponible);

        return productoRepo.guardar(producto);
    }

    public boolean eliminar(Long id) {
        Producto producto = productoRepo.buscarPorId(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Producto no encontrado"));

        if (producto.isEliminado()) {
            throw new IllegalArgumentException(
                    "El producto ya está eliminado");
        }

        return productoRepo.eliminarLogico(id);
    }

    public List<Producto> listarActivos() {
        return productoRepo.listarActivos();
    }
}
