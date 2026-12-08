package com.tp.jpa.repository;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.model.Producto;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityTransaction;

import java.util.List;
import java.util.Optional;

/**
 * Repositorio de Categoria. Además del CRUD heredado implementa la consulta
 * de productos activos pertenecientes a una categoría.
 *
 * Nota de diseño: como la relación es unidireccional y Categoria es la dueña
 * de la colección Set<Producto>, la navegación se hace desde Categoria hacia
 * sus productos (p. ej. JPQL con JOIN sobre c.productos).
 */
public class CategoriaRepository extends BaseRepository<Categoria> {

    public CategoriaRepository() {
        super(Categoria.class);
    }

    /**
     * Retorna los productos activos que pertenecen a la categoría indicada.
     */
    public List<Producto> buscarProductosPorCategoria(Long categoriaId) {
        EntityManager em = emf.createEntityManager();

        try {
            // JPQL: obtiene los productos activos asociados a una categoría.
            String jpql = "SELECT p FROM Categoria c JOIN c.productos p "
                    + "WHERE c.id = :categoriaId "
                    + "AND c.eliminado = false "
                    + "AND p.eliminado = false";

            return em.createQuery(jpql, Producto.class)
                    .setParameter("categoriaId", categoriaId)
                    .getResultList();

        } finally {
            em.close();
        }
    }

    public Optional<Categoria> buscarPorNombre(String nombre) {
        EntityManager em = emf.createEntityManager();

        try {
            String jpql = "SELECT c FROM Categoria c "
                    + "WHERE LOWER(c.nombre) = LOWER(:nombre)";

            return em.createQuery(jpql, Categoria.class)
                    .setParameter("nombre", nombre)
                    .getResultStream()
                    .findFirst();

        } finally {
            em.close();
        }
    }


    public void asociarProducto(Long categoriaId, Long productoId) {

        EntityManager em = emf.createEntityManager();
        EntityTransaction tx = em.getTransaction();

        try {
            tx.begin();

            Categoria categoria = em.find(Categoria.class, categoriaId);

            if (categoria == null || categoria.isEliminado()) {
                throw new IllegalArgumentException(
                        "Categoría inexistente o eliminada"
                );
            }

            Producto producto = em.find(Producto.class, productoId);

            if (producto == null || producto.isEliminado()) {
                throw new IllegalArgumentException(
                        "Producto inexistente o eliminado"
                );
            }

            categoria.addProducto(producto);

            tx.commit();

        } catch (RuntimeException e) {
            if (tx.isActive()) {
                tx.rollback();
            }
            throw e;

        } finally {
            em.close();
        }
    }

}
