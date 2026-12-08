package com.tp.jpa.service;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.repository.CategoriaRepository;

import java.util.List;
import java.util.Optional;

public class CategoriaService {

    private final CategoriaRepository categoriaRepo;

    public CategoriaService() {
        this.categoriaRepo = new CategoriaRepository();
    }

    // ALTA DE CATEGORÍA
    public Categoria registrar(String nombre, String descripcion) {

        validarNombre(nombre);

        String nombreNormalizado = nombre.trim();

        Optional<Categoria> existente =
                categoriaRepo.buscarPorNombre(nombreNormalizado);

        if (existente.isPresent()) {
            throw new IllegalArgumentException(
                    "Ya existe una categoría con ese nombre"
            );
        }

        Categoria categoria = Categoria.builder()
                .nombre(nombreNormalizado)
                .descripcion(descripcion)
                .build();

        return categoriaRepo.guardar(categoria);
    }

    // MODIFICACIÓN DE CATEGORÍA
    public Categoria modificar(
            Long id,
            String nombre,
            String descripcion) {

        validarNombre(nombre);

        Categoria categoria = categoriaRepo.buscarPorId(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Categoría no encontrada"
                ));

        if (categoria.isEliminado()) {
            throw new IllegalArgumentException(
                    "No se puede modificar una categoría eliminada"
            );
        }

        String nombreNormalizado = nombre.trim();

        Optional<Categoria> existente =
                categoriaRepo.buscarPorNombre(nombreNormalizado);

        if (existente.isPresent()
                && !existente.get().getId().equals(id)) {
            throw new IllegalArgumentException(
                    "Ya existe otra categoría con ese nombre"
            );
        }

        categoria.setNombre(nombreNormalizado);
        categoria.setDescripcion(descripcion);

        return categoriaRepo.guardar(categoria);
    }

    // BAJA LÓGICA
    public boolean eliminar(Long id) {

        Categoria categoria = categoriaRepo.buscarPorId(id)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Categoría no encontrada"
                ));

        if (categoria.isEliminado()) {
            throw new IllegalArgumentException(
                    "La categoría ya está eliminada"
            );
        }

        return categoriaRepo.eliminarLogico(id);
    }

    // LISTADO DE CATEGORÍAS ACTIVAS
    public List<Categoria> listarActivas() {
        return categoriaRepo.listarActivos();
    }

    // VALIDACIÓN DEL NOMBRE
    private void validarNombre(String nombre) {

        if (nombre == null || nombre.trim().isEmpty()) {
            throw new IllegalArgumentException(
                    "El nombre de la categoría no puede estar vacío"
            );
        }

        if (nombre.trim().length() > 100) {
            throw new IllegalArgumentException(
                    "El nombre no puede superar los 100 caracteres"
            );
        }
    }


    public void asociarProducto(Long categoriaId, Long productoId) {

        if (categoriaId == null || productoId == null) {
            throw new IllegalArgumentException(
                    "Los IDs de categoría y producto son obligatorios"
            );
        }

        categoriaRepo.asociarProducto(categoriaId, productoId);
    }

}
