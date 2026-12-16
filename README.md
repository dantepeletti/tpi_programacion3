# 🍔 FoodStore

Sistema web de gestión y venta de productos gastronómicos desarrollado como Trabajo Práctico Integrador de **Programación III**.

FoodStore permite explorar un catálogo de productos, gestionar un carrito de compras y realizar pedidos. También cuenta con un panel de administración para gestionar productos, categorías y pedidos. El repositorio incluye un backend independiente desarrollado en Java con persistencia mediante JPA e Hibernate.

## 📌 Características principales

### 🛒 Tienda (frontend)

- Catálogo de productos organizado por categorías.
- Búsqueda de productos y filtros por categoría.
- Ordenamiento por nombre y precio.
- Vista de detalle individual de cada producto.
- Registro e inicio de sesión de usuarios.
- Carrito de compras con modificación de cantidades y eliminación de productos.
- Validación de disponibilidad y stock.
- Checkout con selección de forma de pago, teléfono de contacto y costo de envío.
- Confirmación de pedidos y consulta del historial de pedidos.
- Interfaz adaptable con modo claro y modo oscuro.

### ⚙️ Panel de administración

- Gestión de categorías: alta, modificación, listado y baja.
- Gestión de productos: alta, modificación, listado y baja.
- Gestión de pedidos y actualización de sus estados.
- Filtros de pedidos por estado y ordenamiento por fecha.
- Panel de estadísticas con indicadores y gráficos.
- Protección de las páginas administrativas según el rol del usuario.

### ☕ Backend (Java)

- Gestión de categorías, productos, usuarios y pedidos desde una aplicación de consola.
- Persistencia de entidades mediante Jakarta Persistence (JPA).
- Hibernate como implementación ORM.
- Base de datos H2 en modo archivo.
- Arquitectura organizada en modelos, repositorios, servicios y utilidades.
- Operaciones CRUD y eliminación lógica.
- Validaciones de datos y reglas de negocio.
- Manejo de transacciones con confirmación y rollback.
- Consultas JPQL para recuperar información relacionada.
- Cálculo de subtotales y totales de pedidos mediante `BigDecimal`.
- Reportes de pedidos por usuario, pedidos por estado y total facturado.
- Hash de contraseñas con BCrypt.

## 🧰 Tecnologías utilizadas

| Área | Tecnologías |
|---|---|
| Frontend | HTML5, CSS3, TypeScript |
| Herramientas frontend | Vite, npm |
| Librerías frontend | Bootstrap 5, Chart.js |
| Backend | Java 21 |
| Persistencia | Jakarta Persistence (JPA), Hibernate 6 |
| Base de datos | H2 |
| Seguridad de contraseñas | BCrypt |
| Construcción backend | Gradle |
| Control de versiones | Git y GitHub |

## 🗂️ Estructura del repositorio

```text
tpi_programacion3/
│
├── backend/
│   ├── gradle/
│   │   └── wrapper/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/tp/jpa/
│   │       │   ├── Main.java
│   │       │   ├── model/
│   │       │   │   └── enums/
│   │       │   ├── repository/
│   │       │   ├── service/
│   │       │   └── util/
│   │       └── resources/
│   │           └── META-INF/
│   │               └── persistence.xml
│   ├── build.gradle
│   ├── settings.gradle
│   ├── gradlew
│   └── gradlew.bat
│
├── public/
│   ├── data/             # Datos JSON iniciales
│   └── img/              # Imágenes del catálogo
│
├── src/
│   ├── components/       # Componentes de interfaz
│   ├── css/              # Estilos
│   ├── pages/
│   │   ├── admin/        # Panel de administración
│   │   ├── auth/         # Login y registro
│   │   ├── client/       # Carrito, checkout y pedidos
│   │   └── producto/     # Detalle de producto
│   ├── services/         # Servicios y lógica del frontend
│   ├── types/            # Interfaces y tipos TypeScript
│   ├── utils/            # Utilidades generales
│   └── main.ts
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

## ▶️ Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- JDK 21.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/dantepeletti/tpi_programacion3.git
cd tpi_programacion3
```

### 2. Ejecutar el frontend

Desde la carpeta raíz del proyecto:

```bash
npm install
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

Para generar la versión de producción:

```bash
npm run build
```

### 3. Ejecutar el backend

Desde una terminal, ingresar a la carpeta del backend:

```bash
cd backend
```

En Windows PowerShell:

```powershell
.\gradlew.bat run
```

En Linux o macOS:

```bash
./gradlew run
```

El backend utiliza H2 en modo archivo. La configuración de persistencia se encuentra en:

```text
backend/src/main/resources/META-INF/persistence.xml
```

La base de datos se genera localmente en `backend/data/jpa_db` al ejecutar la aplicación.

## 🏗️ Organización del backend

El backend separa las responsabilidades en distintas capas:

- **model:** entidades del dominio, como `Categoria`, `Producto`, `Usuario`, `Pedido` y `DetallePedido`.
- **repository:** operaciones de persistencia y consultas a través de JPA.
- **service:** validaciones y lógica de negocio.
- **util:** configuración de JPA y herramientas auxiliares, como el hash de contraseñas.
- **Main:** punto de entrada y menú de interacción por consola.

Esta separación permite mantener la lógica de negocio independiente de la interacción por consola y del acceso directo a la base de datos.

## 🔄 Estado de la integración

El frontend y el backend están incluidos en el mismo repositorio, pero actualmente funcionan como implementaciones independientes:

- El frontend carga datos iniciales desde archivos JSON y utiliza `localStorage` para conservar los cambios durante el uso en el navegador.
- El backend Java persiste sus entidades en H2 mediante JPA e Hibernate y se ejecuta desde su propio menú de consola.

**La comunicación entre ambas partes mediante una API REST todavía no está implementada.** Una posible evolución del proyecto es incorporar Spring Boot para exponer endpoints HTTP que permitan al frontend consumir los servicios del backend e intercambiar información en formato JSON.

## 👨‍💻 Autor

**Dante Díaz Peletti**

- GitHub: [@dantepeletti](https://github.com/dantepeletti)

---

Proyecto académico desarrollado para la materia **Programación III**.
