package com.tp.jpa.repository;

import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.Usuario;
import jakarta.persistence.EntityManager;
import jakarta.persistence.TypedQuery;

import java.util.List;
import java.util.Optional;

/**
 * Repositorio de Usuario. Además del CRUD heredado implementa la búsqueda de
 * un usuario activo por su mail y la consulta de los pedidos de un usuario.
 */
public class UsuarioRepository extends BaseRepository<Usuario> {

    public UsuarioRepository() {
        super(Usuario.class);
    }
    /**
     * Retorna el usuario activo con el mail indicado.
     */
    public Optional<Usuario> buscarPorMail(String mail) {
        EntityManager em = emf.createEntityManager();

        try {
            String jpql = "SELECT u FROM Usuario u "
                    + "WHERE LOWER(u.mail) = LOWER(:mail) "
                    + "AND u.eliminado = false";

            TypedQuery<Usuario> query = em.createQuery(jpql, Usuario.class);
            query.setParameter("mail", mail);

            List<Usuario> resultados = query.getResultList();

            return resultados.stream().findFirst();

        } finally {
            em.close();
        }
    }

    public boolean existeMail(String mail) {
        EntityManager em = emf.createEntityManager();

        try {
            String jpql = "SELECT COUNT(u) FROM Usuario u "
                    + "WHERE LOWER(u.mail) = LOWER(:mail)";

            Long cantidad = em.createQuery(jpql, Long.class)
                    .setParameter("mail", mail)
                    .getSingleResult();

            return cantidad > 0;
        } finally {
            em.close();
        }
    }

    /**
     * Retorna los pedidos activos del usuario indicado.
     */
    public List<Pedido> buscarPedidosPorUsuario(Long idUsuario) {
        EntityManager em = emf.createEntityManager();

        try {
            String jpql = "SELECT p FROM Usuario u JOIN u.pedidos p "
                    + "WHERE u.id = :idUsuario "
                    + "AND u.eliminado = false "
                    + "AND p.eliminado = false";

            return em.createQuery(jpql, Pedido.class)
                    .setParameter("idUsuario", idUsuario)
                    .getResultList();

        } finally {
            em.close();
        }
    }
}
