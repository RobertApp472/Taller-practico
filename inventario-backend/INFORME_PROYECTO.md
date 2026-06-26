# 📋 INFORME DEL PROYECTO: SISTEMA DE GESTIÓN DE INVENTARIO EMPRESARIAL

---

## 1. RESUMEN EJECUTIVO

**Nombre del Proyecto:** Inventario Empresa  
**Versión:** 0.0.1-SNAPSHOT  
**Propósito:** Aplicación web para gestionar el inventario de productos de una empresa, incluyendo categorías, proveedores y niveles de stock.

---

## 2. TECNOLOGÍAS Y HERRAMIENTAS UTILIZADAS

### 2.1 Framework Principal
- **Spring Boot 4.1.0** - Framework para desarrollo rápido de aplicaciones Java
- **Java 17** - Lenguaje de programación

### 2.2 Dependencias del Proyecto

#### Backend/ORM
- **Spring Data JPA** - Acceso y gestión de datos mediante ORM (Object-Relational Mapping)
- **Hibernate** - Motor de persistencia de objetos
- **PostgreSQL Driver** - Conector de base de datos PostgreSQL

#### Web
- **Spring Web MVC** - Framework para desarrollar aplicaciones web RESTful
- **Thymeleaf** - Motor de plantillas HTML (aunque no se usa actualmente en endpoints REST)

#### Validación
- **Spring Validation** - Anotaciones para validación de datos (Jakarta Validation)

#### Herramientas de Desarrollo
- **Lombok** - Librería para reducir código boilerplate (getters, setters, constructores)
- **Spring Boot DevTools** - Herramientas para desarrollo con reload automático

#### Testing
- **Spring Boot Test Starter** (para JPA, Thymeleaf, Validation, WebMVC) - Framework de pruebas

### 2.3 Build y Gestión de Dependencias
- **Maven 4.0.0** - Gestor de dependencias y build del proyecto
- **Maven Compiler Plugin** - Plugin para compilación con soporte a Lombok

---

## 3. ARQUITECTURA DEL PROYECTO

### 3.1 Patrón Arquitectónico: MVC (Model-View-Controller)

El proyecto sigue una arquitectura de capas clara:

```
┌─────────────────────────────────────────────┐
│         Controller (REST Endpoints)         │
│    (ProductoController)                     │
└────────────┬────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────┐
│    Service Layer (Lógica de Negocio)        │
│    (ProductoService)                        │
└────────────┬────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────┐
│    Repository Layer (Acceso a Datos)        │
│  (ProductoRepository, CategoriaRepository,  │
│   ProveedorRepository, StockRepository)     │
└────────────┬────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────┐
│    Database Layer (PostgreSQL)              │
└─────────────────────────────────────────────┘
```

### 3.2 Separación de Responsabilidades

- **Controller:** Maneja las peticiones HTTP y retorna respuestas
- **Service:** Implementa la lógica de negocio
- **Repository:** Accede a la base de datos
- **Model:** Define las entidades del dominio

---

## 4. MODELOS DE DATOS (Entidades)

### 4.1 Entidad: Producto

```
Tabla: productos
┌──────────────┬─────────────┬──────────────────────┐
│ Campo        │ Tipo        │ Restricciones        │
├──────────────┼─────────────┼──────────────────────┤
│ id           │ BIGINT      │ PRIMARY KEY (auto)   │
│ nombre       │ VARCHAR(50) │ NOT NULL, 5-50 chars │
│ descripcion  │ VARCHAR(500)│ NOT NULL, max 500    │
│ precio       │ DOUBLE      │ NOT NULL, >= 0       │
│ categoria_id │ BIGINT      │ FOREIGN KEY (FK)     │
│ proveedor_id │ BIGINT      │ FOREIGN KEY (FK)     │
└──────────────┴─────────────┴──────────────────────┘

Validaciones:
- El nombre es obligatorio y debe tener entre 5 y 50 caracteres
- La descripción es obligatoria y máximo 500 caracteres
- El precio es obligatorio y debe ser >= 0
- Tiene relación ManyToOne con Categoría
- Tiene relación ManyToOne con Proveedor
```

### 4.2 Entidad: Categoría

```
Tabla: categorias
┌──────────┬────────────┬────────────────────┐
│ Campo    │ Tipo       │ Restricciones      │
├──────────┼────────────┼────────────────────┤
│ id       │ BIGINT     │ PRIMARY KEY (auto) │
│ nombre   │ VARCHAR    │ NOT NULL           │
└──────────┴────────────┴────────────────────┘

Descripción:
- Tabla simple que clasifica los productos
- Relación: Un producto pertenece a una categoría
```

### 4.3 Entidad: Proveedor

```
Tabla: proveedores
┌──────────┬────────────┬────────────────────┐
│ Campo    │ Tipo       │ Restricciones      │
├──────────┼────────────┼────────────────────┤
│ id       │ BIGINT     │ PRIMARY KEY (auto) │
│ nombre   │ VARCHAR    │ NOT NULL           │
│ telefono │ VARCHAR    │ NULLABLE           │
└──────────┴────────────┴────────────────────┘

Descripción:
- Tabla que almacena información de los proveedores
- Relación: Un producto puede tener un proveedor
```

### 4.4 Entidad: Stock

```
Tabla: stocks
┌──────────────┬─────────┬──────────────────────────┐
│ Campo        │ Tipo    │ Restricciones            │
├──────────────┼─────────┼──────────────────────────┤
│ id           │ BIGINT  │ PRIMARY KEY (auto)       │
│ cantidad     │ INTEGER │ NOT NULL                 │
│ producto_id  │ BIGINT  │ FK (UNIQUE - 1 a 1)     │
└──────────────┴─────────┴──────────────────────────┘

Descripción:
- Tabla que almacena la cantidad disponible de cada producto
- Relación: OneToOne con Producto (un producto = un stock)
- Constraint UNIQUE en producto_id garantiza 1:1
```

---

## 5. ESTRUCTURA DEL PROYECTO

```
inventario-empresa/
│
├── src/
│   ├── main/
│   │   ├── java/org/example/inventarioempresa/
│   │   │   ├── InventarioEmpresaApplication.java    (Punto de entrada)
│   │   │   ├── controller/
│   │   │   │   └── ProductoController.java           (Endpoints REST)
│   │   │   ├── model/
│   │   │   │   ├── Producto.java                    (Entidad)
│   │   │   │   ├── Categoria.java                   (Entidad)
│   │   │   │   ├── Proveedor.java                   (Entidad)
│   │   │   │   └── Stock.java                       (Entidad)
│   │   │   ├── repository/
│   │   │   │   ├── ProductoRepository.java          (Acceso a datos)
│   │   │   │   ├── CategoriaRepository.java         (Acceso a datos)
│   │   │   │   ├── ProveedorRepository.java         (Acceso a datos)
│   │   │   │   └── StockRepository.java             (Acceso a datos)
│   │   │   └── service/
│   │   │       └── ProductoService.java             (Lógica de negocio)
│   │   │
│   │   └── resources/
│   │       └── application.properties               (Configuración)
│   │
│   └── test/
│       └── java/org/example/inventarioempresa/
│           └── InventarioEmpresaApplicationTests.java
│
├── target/                              (Compilación)
├── pom.xml                              (Configuración Maven)
├── mvnw / mvnw.cmd                      (Maven Wrapper)
├── HELP.md                              (Documentación básica)
└── INFORME_PROYECTO.md                  (Este archivo)
```

---

## 6. ENDPOINTS REST API

### 6.1 Base URL
```
http://localhost:8080/api/productos
```

### 6.2 Operaciones CRUD

#### 1. CREAR PRODUCTO
```
POST /api/productos
Content-Type: application/json

Request Body:
{
  "nombre": "Laptop Dell",
  "descripcion": "Laptop para desarrollo",
  "precio": 1200.00,
  "categoria": {
    "id": 1
  },
  "proveedor": {
    "id": 1
  }
}

Response (201 Created):
{
  "id": 1,
  "nombre": "Laptop Dell",
  "descripcion": "Laptop para desarrollo",
  "precio": 1200.00,
  "categoria": {...},
  "proveedor": {...}
}
```

#### 2. OBTENER TODOS LOS PRODUCTOS
```
GET /api/productos

Response (200 OK):
[
  {
    "id": 1,
    "nombre": "Laptop Dell",
    ...
  },
  {
    "id": 2,
    "nombre": "Monitor LG",
    ...
  }
]
```

#### 3. OBTENER UN PRODUCTO POR ID
```
GET /api/productos/{id}

Response (200 OK):
{
  "id": 1,
  "nombre": "Laptop Dell",
  ...
}

Response (404 Not Found) - Si no existe
```

#### 4. ACTUALIZAR PRODUCTO
```
PUT /api/productos/{id}
Content-Type: application/json

Request Body:
{
  "nombre": "Laptop Dell XPS",
  "descripcion": "Laptop actualizada",
  "precio": 1500.00,
  "categoria": {...},
  "proveedor": {...}
}

Response (200 OK):
{
  "id": 1,
  "nombre": "Laptop Dell XPS",
  ...
}

Response (404 Not Found) - Si no existe
```

#### 5. ELIMINAR PRODUCTO
```
DELETE /api/productos/{id}

Response (204 No Content) - Eliminado exitosamente

Response (404 Not Found) - Si no existe
```

---

## 7. CONFIGURACIÓN DE LA BASE DE DATOS

### 7.1 Archivo: application.properties

```properties
# Nombre de la aplicación
spring.application.name=inventario-empresa

# Puerto del servidor
server.port=8080

# Configuración de base de datos PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/prog3_online
spring.datasource.username=postgres
spring.datasource.password=.1234.
spring.datasource.driver-class-name=org.postgresql.Driver

# Configuración de Hibernate/JPA
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update        # Auto-actualizar schema
spring.jpa.show-sql=true                    # Mostrar queries SQL
spring.jpa.properties.hibernate.format_sql=true  # Formatear SQL
```

### 7.2 Configuración de Base de Datos

- **Motor:** PostgreSQL
- **Host:** localhost
- **Puerto:** 5432
- **Base de Datos:** prog3_online
- **Usuario:** postgres
- **Contraseña:** .1234.

---

## 8. FLUJO DE FUNCIONAMIENTO

### 8.1 Flujo de una Petición (Ejemplo: Crear Producto)

```
1. Cliente (REST Client/Frontend)
   │
   └──► POST /api/productos
        {nombre: "Producto X", ...}
        
2. ProductoController.createProducto()
   │
   └──► @Valid valida los datos
   
3. ProductoService.createProducto()
   │
   └──► Aplica lógica de negocio
   
4. ProductoRepository.save()
   │
   └──► Hibernate genera SQL
   
5. Base de Datos PostgreSQL
   │
   └──► INSERT INTO productos (...)
   
6. Respuesta
   └──► 201 CREATED + JSON del producto creado
```

### 8.2 Operación de Actualización

1. Se verifica que el producto exista por ID
2. Si existe, se actualizan solo los campos proporcionados
3. Se guarda la entidad actualizada
4. Se retorna el producto actualizado o 404 si no existe

### 8.3 Transacciones

- El service usa `@Transactional` para garantizar consistencia
- Las operaciones de base de datos son atómicas
- En caso de error, se revierten automáticamente

---

## 9. SEGURIDAD Y CARACTERÍSTICAS

### 9.1 Seguridad CORS
- `@CrossOrigin(origins = "*")` permite acceso desde cualquier dominio
- Recomendación: Especificar dominios permitidos en producción

### 9.2 Validación de Datos
- **Nombre:** No vacío, 5-50 caracteres
- **Descripción:** No vacía, máximo 500 caracteres
- **Precio:** No negativo (>= 0)
- Validación usando anotaciones de Jakarta Validation

### 9.3 Manejo de Errores
- HTTP 201: Creación exitosa
- HTTP 200: Operación exitosa
- HTTP 404: Recurso no encontrado
- HTTP 204: Eliminación exitosa (sin contenido)
- Validación automática de RequestBody

---

## 10. CÓMO SE HIZO (PROCESO DE DESARROLLO)

### 10.1 Inicialización del Proyecto
1. Creación del proyecto con Spring Boot Starter
2. Configuración de Maven (pom.xml)
3. Selección de dependencias necesarias

### 10.2 Modelado de Entidades
1. Definición de las tablas necesarias
2. Creación de las clases de modelo (Producto, Categoría, Proveedor, Stock)
3. Configuración de relaciones entre entidades (ManyToOne, OneToOne)
4. Aplicación de anotaciones de validación (Jakarta Validation)

### 10.3 Capa de Persistencia
1. Creación de interfaces Repository extendiendo JpaRepository
2. Spring Data JPA proporciona automáticamente CRUD básico

### 10.4 Capa de Negocio
1. Desarrollo del ProductoService
2. Implementación de operaciones CRUD
3. Uso de @Transactional para transacciones
4. Manejo de Optional para búsquedas

### 10.5 Capa de Presentación (API REST)
1. Creación del ProductoController
2. Definición de endpoints REST
3. Aplicación de anotaciones REST (@RestController, @RequestMapping, etc.)
4. Validación de datos con @Valid
5. Respuestas HTTP apropiadas

### 10.6 Configuración
1. Ajuste de application.properties
2. Configuración de conexión a PostgreSQL
3. Activación de auto-update de schema con Hibernate

---

## 11. DEPENDENCIAS Y VERSIONES

```xml
Dependencias Principales:
├── Spring Boot Starter Parent 4.1.0
├── Spring Data JPA
├── Spring Web MVC
├── Spring Validation
├── Spring Boot DevTools
├── Thymeleaf
├── PostgreSQL Driver
├── Lombok
└── Spring Boot Test Starters
```

---

## 12. REQUISITOS DEL SISTEMA

- **Java:** 17 o superior
- **Maven:** 3.6 o superior
- **PostgreSQL:** 10 o superior
- **Base de Datos:** prog3_online (debe existir)

---

## 13. CÓMO EJECUTAR EL PROYECTO

### 13.1 Compilación
```bash
./mvnw clean compile
```

### 13.2 Ejecutar Tests
```bash
./mvnw test
```

### 13.3 Build JAR
```bash
./mvnw clean package
```

### 13.4 Ejecutar la Aplicación
```bash
./mvnw spring-boot:run
```

O ejecutar el JAR compilado:
```bash
java -jar target/inventario-empresa-0.0.1-SNAPSHOT.jar
```

### 13.5 Verificar que está ejecutándose
```
http://localhost:8080/api/productos
```

---

## 14. EXTENSIONES FUTURAS RECOMENDADAS

1. **Autenticación y Autorización:** Implementar Spring Security con JWT
2. **API Documentation:** Agregar Swagger/OpenAPI
3. **Búsqueda Avanzada:** Implementar queries personalizadas en repositories
4. **Paginación:** Agregar soporte de paginación en listados
5. **Caché:** Implementar Redis o cache local
6. **Logging:** Agregar SLF4J/Logback
7. **Gestión de Excepciones:** Centralizar manejo de excepciones
8. **Frontend:** Desarrollar interfaz con Angular/React/Vue
9. **Reportes:** Generación de reportes en PDF/Excel
10. **Auditoría:** Registrar cambios de datos

---

## 15. CONCLUSIÓN

Este proyecto implementa un sistema completo de gestión de inventario usando:
- **Arquitectura MVC** bien definida
- **Spring Boot** para desarrollo rápido
- **JPA/Hibernate** para persistencia
- **REST API** para acceso a datos
- **PostgreSQL** como base de datos

El proyecto está listo para ser extendido con funcionalidades adicionales y es un buen ejemplo de cómo estructurar una aplicación empresarial con Spring Boot.

---

**Fecha de Generación:** 25 de Junio de 2026  
**Versión:** 1.0

