package com.tp.jpa;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.model.Producto;
import com.tp.jpa.model.Usuario;
import com.tp.jpa.model.Pedido;
import com.tp.jpa.model.enums.EstadoPedido;
import com.tp.jpa.model.enums.FormaPago;
import com.tp.jpa.service.PedidoService;
import com.tp.jpa.service.UsuarioService;
import com.tp.jpa.service.ProductoService;
import com.tp.jpa.service.CategoriaService;
import com.tp.jpa.service.ReporteService;
import com.tp.jpa.util.JPAUtil;

import java.util.Optional;
import java.util.List;
import java.util.Scanner;
import java.util.HashMap;
import java.util.Map;
import java.math.BigDecimal;

/**
 * Clase principal: menú de consola del sistema Food Store.
 * Orden de uso natural: Categorías -> Productos -> Usuarios -> Pedidos.
 */
public class Main {

    private static final Scanner sc = new Scanner(System.in);

    private static final CategoriaService categoriaService = new CategoriaService();
    private static final ProductoService productoService = new ProductoService();
    private static final UsuarioService usuarioService = new UsuarioService();
    private static final PedidoService pedidoService = new PedidoService();
    private static final ReporteService reporteService = new ReporteService();

    public static void main(String[] args) {


        boolean salir = false;
        while (!salir) {
            System.out.println();
            System.out.println("===== FOOD STORE - MENÚ PRINCIPAL =====");
            System.out.println("1. Gestionar Categorías");
            System.out.println("2. Gestionar Productos");
            System.out.println("3. Gestionar Usuarios");
            System.out.println("4. Gestionar Pedidos");
            System.out.println("5. Reportes");
            System.out.println("0. Salir");
            System.out.print("Opción: ");
            String op = sc.nextLine().trim();
            switch (op) {
                case "1": menuCategorias(); break;
                case "2": menuProductos(); break;
                case "3": menuUsuarios(); break;
                case "4": menuPedidos(); break;
                case "5": menuReportes(); break;
                case "0": salir = true; break;
                default: System.out.println("Opción inválida.");
            }
        }

        JPAUtil.close();
        System.out.println("Aplicación finalizada.");
    }

    // ── Submenús ─────────────────────────────────────────────────

    private static void menuCategorias() {

        boolean volver = false;

        while (!volver) {

            System.out.println("\n===== GESTIÓN DE CATEGORÍAS =====");
            System.out.println("1. Registrar categoría");
            System.out.println("2. Modificar categoría");
            System.out.println("3. Dar de baja categoría");
            System.out.println("4. Listar categorías");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            try {
                switch (op) {

                    case "1":
                        System.out.print("Nombre: ");
                        String nombre = sc.nextLine();

                        System.out.print("Descripción: ");
                        String descripcion = sc.nextLine();

                        Categoria nueva = categoriaService.registrar(
                                nombre, descripcion
                        );

                        System.out.println("Categoría registrada correctamente.");
                        System.out.println("ID: " + nueva.getId());
                        break;

                    case "2":
                        System.out.print("ID de la categoría: ");
                        Long idModificar = Long.parseLong(sc.nextLine());

                        System.out.print("Nuevo nombre: ");
                        String nuevoNombre = sc.nextLine();

                        System.out.print("Nueva descripción: ");
                        String nuevaDescripcion = sc.nextLine();

                        categoriaService.modificar(
                                idModificar, nuevoNombre, nuevaDescripcion
                        );

                        System.out.println("Categoría modificada correctamente.");
                        break;

                    case "3":
                        System.out.print("ID de la categoría: ");
                        Long idEliminar = Long.parseLong(sc.nextLine());

                        categoriaService.eliminar(idEliminar);

                        System.out.println("Categoría dada de baja correctamente.");
                        break;

                    case "4":
                        List<Categoria> categorias = categoriaService.listarActivas();

                        if (categorias.isEmpty()) {
                            System.out.println("No hay categorías registradas.");
                        } else {
                            System.out.println("\n--- CATEGORÍAS ACTIVAS ---");

                            for (Categoria categoria : categorias) {
                                System.out.println(
                                        "ID: " + categoria.getId()
                                                + " | Nombre: " + categoria.getNombre()
                                                + " | Descripción: " + categoria.getDescripcion()
                                );
                            }
                        }
                        break;

                    case "0":
                        volver = true;
                        break;

                    default:
                        System.out.println("Opción inválida.");
                }

            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }


    private static void menuProductos() {

        boolean volver = false;

        while (!volver) {

            System.out.println("\n===== GESTIÓN DE PRODUCTOS =====");
            System.out.println("1. Registrar producto");
            System.out.println("2. Modificar producto");
            System.out.println("3. Dar de baja producto");
            System.out.println("4. Listar productos");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            try {
                switch (op) {

                    case "1": {
                        System.out.print("Nombre: ");
                        String nombre = sc.nextLine();

                        System.out.print("Precio: ");
                        BigDecimal precio = new BigDecimal(sc.nextLine().trim());

                        System.out.print("Descripción: ");
                        String descripcion = sc.nextLine();

                        System.out.print("Stock: ");
                        Integer stock = Integer.parseInt(sc.nextLine());

                        System.out.print("Imagen: ");
                        String imagen = sc.nextLine();

                        boolean disponible = leerDisponible();

                        Producto nuevo = productoService.registrar(
                                nombre, precio, descripcion,
                                stock, imagen, disponible
                        );

                        System.out.println("Producto registrado correctamente.");
                        System.out.println("ID: " + nuevo.getId());
                        break;
                    }

                    case "2": {
                        System.out.print("ID del producto: ");
                        Long id = Long.parseLong(sc.nextLine());

                        System.out.print("Nuevo nombre: ");
                        String nombre = sc.nextLine();

                        System.out.print("Nuevo precio: ");
                        BigDecimal precio = new BigDecimal(sc.nextLine().trim());

                        System.out.print("Nueva descripción: ");
                        String descripcion = sc.nextLine();

                        System.out.print("Nuevo stock: ");
                        Integer stock = Integer.parseInt(sc.nextLine());

                        System.out.print("Nueva imagen: ");
                        String imagen = sc.nextLine();

                        boolean disponible = leerDisponible();

                        productoService.modificar(
                                id, nombre, precio, descripcion,
                                stock, imagen, disponible
                        );

                        System.out.println("Producto modificado correctamente.");
                        break;
                    }

                    case "3": {
                        System.out.print("ID del producto: ");
                        Long id = Long.parseLong(sc.nextLine());

                        boolean eliminado = productoService.eliminar(id);

                        if (eliminado) {
                            System.out.println("Producto dado de baja correctamente.");
                        } else {
                            System.out.println("No se encontró el producto.");
                        }
                        break;
                    }

                    case "4": {
                        List<Producto> productos = productoService.listarActivos();

                        if (productos.isEmpty()) {
                            System.out.println("No hay productos registrados.");
                        } else {
                            System.out.println("\n--- PRODUCTOS ACTIVOS ---");

                            for (Producto producto : productos) {
                                System.out.println(
                                        "ID: " + producto.getId()
                                                + " | Nombre: " + producto.getNombre()
                                                + " | Precio: " + producto.getPrecio()
                                                + " | Stock: " + producto.getStock()
                                                + " | Disponible: " + producto.getDisponible()
                                );
                            }
                        }
                        break;
                    }

                    case "0":
                        volver = true;
                        break;

                    default:
                        System.out.println("Opción inválida.");
                }

            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

    private static boolean leerDisponible() {

        System.out.print("¿Está disponible? (S/N): ");
        String respuesta = sc.nextLine().trim();

        if (respuesta.equalsIgnoreCase("s")) {
            return true;
        }

        if (respuesta.equalsIgnoreCase("n")) {
            return false;
        }

        throw new IllegalArgumentException(
                "Ingresá S para sí o N para no."
        );
    }



    private static void menuUsuarios() {

        boolean volver = false;

        while (!volver) {

            System.out.println("\n===== GESTIÓN DE USUARIOS =====");
            System.out.println("1. Registrar usuario");
            System.out.println("2. Modificar usuario");
            System.out.println("3. Dar de baja usuario");
            System.out.println("4. Listar usuarios");
            System.out.println("5. Buscar usuario por email");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            try {
                switch (op) {

                    case "1": {
                        System.out.print("Nombre: ");
                        String nombre = sc.nextLine();

                        System.out.print("Apellido: ");
                        String apellido = sc.nextLine();

                        System.out.print("Email: ");
                        String mail = sc.nextLine();

                        System.out.print("Celular: ");
                        String celular = sc.nextLine();

                        System.out.print("Contraseña: ");
                        String contrasena = sc.nextLine();

                        Usuario nuevo = usuarioService.registrar(
                                nombre, apellido, mail, celular, contrasena
                        );

                        System.out.println("Usuario registrado correctamente.");
                        System.out.println("ID: " + nuevo.getId());
                        break;
                    }

                    case "2": {
                        System.out.print("ID del usuario: ");
                        Long id = Long.parseLong(sc.nextLine());

                        System.out.print("Nuevo nombre: ");
                        String nombre = sc.nextLine();

                        System.out.print("Nuevo apellido: ");
                        String apellido = sc.nextLine();

                        System.out.print("Nuevo email: ");
                        String mail = sc.nextLine();

                        System.out.print("Nuevo celular: ");
                        String celular = sc.nextLine();

                        System.out.print("Nueva contraseña (vacío para mantener la actual): ");
                        String contrasena = sc.nextLine();

                        usuarioService.modificar(
                                id, nombre, apellido, mail, celular, contrasena
                        );

                        System.out.println("Usuario modificado correctamente.");
                        break;
                    }

                    case "3": {
                        System.out.print("ID del usuario: ");
                        Long id = Long.parseLong(sc.nextLine());

                        boolean eliminado = usuarioService.eliminar(id);

                        if (eliminado) {
                            System.out.println("Usuario dado de baja correctamente.");
                        } else {
                            System.out.println("No se encontró el usuario.");
                        }
                        break;
                    }

                    case "4": {
                        List<Usuario> usuarios = usuarioService.listarActivos();

                        if (usuarios.isEmpty()) {
                            System.out.println("No hay usuarios registrados.");
                        } else {
                            System.out.println("\n--- USUARIOS ACTIVOS ---");

                            for (Usuario usuario : usuarios) {
                                System.out.println(
                                        "ID: " + usuario.getId()
                                                + " | Nombre: " + usuario.getNombre()
                                                + " | Apellido: " + usuario.getApellido()
                                                + " | Email: " + usuario.getMail()
                                                + " | Celular: " + usuario.getCelular()
                                                + " | Rol: " + usuario.getRol()
                                );
                            }
                        }
                        break;
                    }

                    case "5": {
                        System.out.print("Email del usuario: ");
                        String mail = sc.nextLine();

                        Optional<Usuario> resultado =
                                usuarioService.buscarPorMail(mail);

                        if (resultado.isPresent()) {
                            Usuario usuario = resultado.get();

                            System.out.println("\n--- USUARIO ENCONTRADO ---");
                            System.out.println("ID: " + usuario.getId());
                            System.out.println("Nombre: " + usuario.getNombre());
                            System.out.println("Apellido: " + usuario.getApellido());
                            System.out.println("Email: " + usuario.getMail());
                            System.out.println("Celular: " + usuario.getCelular());
                            System.out.println("Rol: " + usuario.getRol());

                        } else {
                            System.out.println("No se encontró un usuario con ese email.");
                        }
                        break;
                    }

                    case "0":
                        volver = true;
                        break;

                    default:
                        System.out.println("Opción inválida.");
                }

            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }


    private static void menuPedidos() {

        boolean volver = false;

        while (!volver) {

            System.out.println("\n===== GESTIÓN DE PEDIDOS =====");
            System.out.println("1. Crear pedido");
            System.out.println("2. Cambiar estado");
            System.out.println("3. Dar de baja pedido");
            System.out.println("4. Listar pedidos por estado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            try {
                switch (op) {

                    case "1": {
                        System.out.print("ID del usuario: ");
                        Long idUsuario = Long.parseLong(sc.nextLine());

                        Map<Long, Integer> productos = new HashMap<>();

                        System.out.println("\n--- PRODUCTOS DEL PEDIDO ---");
                        System.out.println("Ingresá 0 como ID para finalizar.");

                        while (true) {
                            System.out.print("ID del producto: ");
                            Long idProducto = Long.parseLong(sc.nextLine());

                            if (idProducto == 0) {
                                break;
                            }

                            System.out.print("Cantidad: ");
                            Integer cantidad = Integer.parseInt(sc.nextLine());

                            productos.merge(idProducto, cantidad, Integer::sum);
                        }

                        System.out.println("\nFormas de pago disponibles:");
                        System.out.println("TARJETA");
                        System.out.println("TRANSFERENCIA");
                        System.out.println("EFECTIVO");

                        System.out.print("Forma de pago: ");
                        FormaPago formaPago = FormaPago.valueOf(
                                sc.nextLine().trim().toUpperCase()
                        );

                        Pedido nuevo = pedidoService.crearPedido(
                                idUsuario, productos, formaPago
                        );

                        System.out.println("\nPedido creado correctamente.");
                        System.out.println("ID: " + nuevo.getId());
                        System.out.println("Estado: " + nuevo.getEstado());
                        System.out.println("Total: " + nuevo.getTotal());
                        System.out.println("Forma de pago: " + nuevo.getFormaPago());

                        break;
                    }

                    case "2": {
                        System.out.print("ID del pedido: ");
                        Long idPedido = Long.parseLong(sc.nextLine());

                        System.out.println("\nEstados disponibles:");
                        for (EstadoPedido estado : EstadoPedido.values()) {
                            System.out.println("- " + estado);
                        }

                        System.out.print("Nuevo estado: ");
                        EstadoPedido nuevoEstado = EstadoPedido.valueOf(
                                sc.nextLine().trim().toUpperCase()
                        );

                        Pedido actualizado = pedidoService.cambiarEstado(
                                idPedido, nuevoEstado
                        );

                        System.out.println("Estado del pedido actualizado.");
                        System.out.println("Nuevo estado: " + actualizado.getEstado());

                        break;
                    }

                    case "3": {
                        System.out.print("ID del pedido: ");
                        Long idPedido = Long.parseLong(sc.nextLine());

                        pedidoService.eliminar(idPedido);

                        System.out.println("Pedido dado de baja correctamente.");

                        break;
                    }

                    case "4": {
                        System.out.println("\nEstados disponibles:");
                        for (EstadoPedido estado : EstadoPedido.values()) {
                            System.out.println("- " + estado);
                        }

                        System.out.print("Estado a consultar: ");
                        EstadoPedido estado = EstadoPedido.valueOf(
                                sc.nextLine().trim().toUpperCase()
                        );

                        List<Pedido> pedidos = pedidoService.listarPorEstado(estado);

                        if (pedidos.isEmpty()) {
                            System.out.println("No hay pedidos para ese estado.");
                        } else {
                            System.out.println("\n--- PEDIDOS ---");

                            for (Pedido pedido : pedidos) {
                                System.out.println(
                                        "ID: " + pedido.getId()
                                                + " | Estado: " + pedido.getEstado()
                                                + " | Total: " + pedido.getTotal()
                                                + " | Forma de pago: " + pedido.getFormaPago()
                                );
                            }
                        }

                        break;
                    }

                    case "0":
                        volver = true;
                        break;

                    default:
                        System.out.println("Opción inválida.");
                }

            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }


    private static void menuReportes() {

        boolean volver = false;

        while (!volver) {

            System.out.println("\n===== REPORTES =====");
            System.out.println("1. Productos por categoría");
            System.out.println("2. Pedidos por usuario");
            System.out.println("3. Pedidos por estado");
            System.out.println("4. Total facturado");
            System.out.println("0. Volver");
            System.out.print("Opción: ");

            String op = sc.nextLine().trim();

            try {
                switch (op) {

                    case "1": {
                        System.out.print("ID de la categoría: ");
                        Long idCategoria = Long.parseLong(sc.nextLine());

                        List<Producto> productos =
                                reporteService.buscarProductosPorCategoria(idCategoria);

                        if (productos.isEmpty()) {
                            System.out.println("No hay productos activos en esta categoría.");
                        } else {
                            System.out.println("\n--- PRODUCTOS POR CATEGORÍA ---");

                            for (Producto producto : productos) {
                                System.out.println(
                                        "ID: " + producto.getId()
                                                + " | Nombre: " + producto.getNombre()
                                                + " | Precio: " + producto.getPrecio()
                                                + " | Stock: " + producto.getStock()
                                );
                            }
                        }
                        break;
                    }

                    case "2": {
                        System.out.print("ID del usuario: ");
                        Long idUsuario = Long.parseLong(sc.nextLine());

                        List<Pedido> pedidos =
                                reporteService.buscarPedidosPorUsuario(idUsuario);

                        if (pedidos.isEmpty()) {
                            System.out.println("El usuario no tiene pedidos registrados.");
                        } else {
                            System.out.println("\n--- PEDIDOS POR USUARIO ---");

                            for (Pedido pedido : pedidos) {
                                System.out.println(
                                        "ID: " + pedido.getId()
                                                + " | Estado: " + pedido.getEstado()
                                                + " | Total: " + pedido.getTotal()
                                                + " | Forma de pago: " + pedido.getFormaPago()
                                );
                            }
                        }
                        break;
                    }

                    case "3": {
                        System.out.println("\nEstados disponibles:");

                        for (EstadoPedido estado : EstadoPedido.values()) {
                            System.out.println("- " + estado);
                        }

                        System.out.print("Estado a consultar: ");
                        EstadoPedido estado = EstadoPedido.valueOf(
                                sc.nextLine().trim().toUpperCase()
                        );

                        List<Pedido> pedidos =
                                reporteService.buscarPedidosPorEstado(estado);

                        if (pedidos.isEmpty()) {
                            System.out.println("No hay pedidos para ese estado.");
                        } else {
                            System.out.println("\n--- PEDIDOS POR ESTADO ---");

                            for (Pedido pedido : pedidos) {
                                System.out.println(
                                        "ID: " + pedido.getId()
                                                + " | Estado: " + pedido.getEstado()
                                                + " | Total: " + pedido.getTotal()
                                                + " | Forma de pago: " + pedido.getFormaPago()
                                );
                            }
                        }
                        break;
                    }

                    case "4": {
                        BigDecimal total = reporteService.calcularTotalFacturado();

                        System.out.println("\n--- TOTAL FACTURADO ---");
                        System.out.println("Total: $" + total);
                        break;
                    }

                    case "0":
                        volver = true;
                        break;

                    default:
                        System.out.println("Opción inválida.");
                }

            } catch (IllegalArgumentException e) {
                System.out.println("Error: " + e.getMessage());
            }
        }
    }

}
