
package com.tp.jpa.service;

import com.tp.jpa.model.Usuario;
import com.tp.jpa.repository.UsuarioRepository;
import com.tp.jpa.util.PasswordUtil;

import java.util.List;
import java.util.Optional;

public class UsuarioService {

    private final UsuarioRepository usuarioRepo;

    public UsuarioService() {
        this.usuarioRepo = new UsuarioRepository();
    }

    public Usuario registrar(String nombre, String apellido, String mail,
                             String celular, String password) {

        if (nombre == null || nombre.isBlank())
            throw new IllegalArgumentException("El nombre no puede estar vacío");

        if (apellido == null || apellido.isBlank())
            throw new IllegalArgumentException("El apellido no puede estar vacío");

        if (mail == null || mail.isBlank())
            throw new IllegalArgumentException("El mail no puede estar vacío");

        if (password == null || password.isBlank())
            throw new IllegalArgumentException("El password no puede estar vacío");

        nombre = nombre.trim();
        apellido = apellido.trim();
        mail = mail.trim().toLowerCase();

        if (nombre.length() > 50 || apellido.length() > 50)
            throw new IllegalArgumentException("El nombre y apellido no pueden superar los 50 caracteres");

        if (mail.length() > 150)
            throw new IllegalArgumentException("El mail no puede superar los 150 caracteres");

        if (celular != null && celular.length() > 20)
            throw new IllegalArgumentException("El celular no puede superar los 20 caracteres");

        if (usuarioRepo.existeMail(mail))
            throw new IllegalArgumentException("Ya existe un usuario registrado con ese mail");

        Usuario usuario = Usuario.builder()
                .nombre(nombre)
                .apellido(apellido)
                .mail(mail)
                .celular(celular)
                .password(PasswordUtil.hashPassword(password))
                .build();

        return usuarioRepo.guardar(usuario);
    }

    public Usuario modificar(Long id, String nombre, String apellido, String mail,
                             String celular, String password) {

        if (nombre == null || nombre.isBlank())
            throw new IllegalArgumentException("El nombre no puede estar vacío");

        if (apellido == null || apellido.isBlank())
            throw new IllegalArgumentException("El apellido no puede estar vacío");

        if (mail == null || mail.isBlank())
            throw new IllegalArgumentException("El mail no puede estar vacío");

        nombre = nombre.trim();
        apellido = apellido.trim();
        mail = mail.trim().toLowerCase();

        if (nombre.length() > 50 || apellido.length() > 50)
            throw new IllegalArgumentException("El nombre y apellido no pueden superar los 50 caracteres");

        if (mail.length() > 150)
            throw new IllegalArgumentException("El mail no puede superar los 150 caracteres");

        if (celular != null && celular.length() > 20)
            throw new IllegalArgumentException("El celular no puede superar los 20 caracteres");

        Usuario usuario = usuarioRepo.buscarPorId(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));

        if (usuario.isEliminado())
            throw new IllegalArgumentException("No se puede modificar un usuario eliminado");

        if (usuarioRepo.existeMail(mail) && !usuario.getMail().equalsIgnoreCase(mail))
            throw new IllegalArgumentException("Ya existe otro usuario registrado con ese mail");

        usuario.setNombre(nombre);
        usuario.setApellido(apellido);
        usuario.setMail(mail);
        usuario.setCelular(celular);

        // El password solo se modifica si se proporciona uno nuevo.
        if (password != null && !password.isBlank()) {
            usuario.setPassword(PasswordUtil.hashPassword(password));
        }

        return usuarioRepo.guardar(usuario);
    }

    public boolean eliminar(Long id) {

        Usuario usuario = usuarioRepo.buscarPorId(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));

        if (usuario.isEliminado())
            throw new IllegalArgumentException("El usuario ya está eliminado");

        return usuarioRepo.eliminarLogico(id);
    }

    public List<Usuario> listarActivos() {
        return usuarioRepo.listarActivos();
    }

    public Optional<Usuario> buscarPorMail(String mail) {

        if (mail == null || mail.isBlank())
            throw new IllegalArgumentException("El mail no puede estar vacío");

        return usuarioRepo.buscarPorMail(mail.trim().toLowerCase());
    }
}
