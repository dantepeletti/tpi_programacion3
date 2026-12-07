package com.tp.jpa;

import com.tp.jpa.model.Categoria;
import com.tp.jpa.service.CategoriaService;
import com.tp.jpa.util.JPAUtil;

import java.util.List;
import java.util.Scanner;
/**
 * Clase principal: menú de consola del sistema Food Store.
 * Orden de uso natural: Categorías -> Productos -> Usuarios -> Pedidos.
 */
public class Main {

    private static final Scanner sc = new Scanner(System.in);

    private static final CategoriaService categoriaService = new CategoriaService();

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
        // TODO: Implementar submenú de Productos.
        // Opciones: 1-Alta  2-Modificar  3-Baja lógica  4-Listado  0-Volver
        System.out.println("[Productos] → TODO: implementar");
    }

    private static void menuUsuarios() {
        // TODO: Implementar submenú de Usuarios.
        // Opciones: 1-Alta  2-Modificar  3-Baja lógica  4-Listado  5-Buscar por mail  0-Volver
        System.out.println("[Usuarios] → TODO: implementar");
    }

    private static void menuPedidos() {
        // TODO: Implementar submenú de Pedidos.
        // Opciones: 1-Alta  2-Cambiar estado  3-Baja lógica  4-Listado
        //           5-Por usuario  6-Por estado  0-Volver
        System.out.println("[Pedidos] → TODO: implementar");
    }

    private static void menuReportes() {
        // TODO: Implementar submenú de Reportes.
        // Opciones: 1-Productos por categoría  2-Pedidos por usuario
        //           3-Pedidos por estado  4-Total facturado  0-Volver
        System.out.println("[Reportes] → TODO: implementar");
    }

}
