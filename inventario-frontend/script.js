const URL_API = "http://localhost:8080/api/productos";
document.addEventListener("DOMContentLoaded", () => {
    listarProductos();

    document.getElementById("productoForm").addEventListener("submit", guardarOActualizarProducto);
});

//listar productos en la tabla 
async function listarProductos() {
    try {
        const respuesta = await fetch(URL_API);
        const productos = await respuesta.json();
        
        const tbody = document.getElementById("tablaProductosBody");
        tbody.innerHTML = ""; //limpiar tabla

        productos.forEach(prod => {
            tbody.innerHTML += `
                <tr>
                    <td>${prod.id}</td>
                    <td><strong>${prod.nombre}</strong></td>
                    <td>${prod.descripcion}</td>
                    <td>$${prod.precio.toFixed(2)}</td>
                    <td>ID: ${prod.categoria ? prod.categoria.id : 'N/A'}</td>
                    <td>ID: ${prod.proveedor ? prod.proveedor.id : 'N/A'}</td>
                    <td>
                        <button class="btn-edit" onclick="cargarDatosEnFormulario(${JSON.stringify(prod).split('"').join('&quot;')})">Editar</button>
                        <button class="btn-delete" onclick="eliminarProducto(${prod.id})">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        console.error("Error al obtener productos:", error);
    }
}

//guardar o actualizar datos
async function guardarOActualizarProducto(event) {
    event.preventDefault();

    const id = document.getElementById("productoId").value;
    const nombre = document.getElementById("nombre").value;
    const descripcion = document.getElementById("descripcion").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const categoriaId = parseInt(document.getElementById("categoriaId").value);
    const proveedorId = parseInt(document.getElementById("proveedorId").value);

    const productoData = {
        nombre: nombre,
        descripcion: descripcion,
        precio: precio,
        categoria: { id: categoriaId },
        proveedor: { id: proveedorId }
    };

    let url = URL_API;
    let metodo = "POST";

    if (id) {
        url = `${URL_API}/${id}`;
        metodo = "PUT";
    }

    try {
        const respuesta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(productoData)
        });

        if (respuesta.ok) {
            alert(id ? "¡Producto actualizado con éxito!" : "¡Producto creado con éxito!");
            document.getElementById("productoForm").reset();
            document.getElementById("productoId").value = ""; 
        } else {
            alert("Error al procesar el producto. Verifica las validaciones del backend.");
        }
    } catch (error) {
        console.error("Error en la petición:", error);
    }
}

//cargar datos en el formulario para editar
function cargarDatosEnFormulario(producto) {
    document.getElementById("productoId").value = producto.id;
    document.getElementById("nombre").value = producto.nombre;
    document.getElementById("descripcion").value = producto.descripcion;
    document.getElementById("precio").value = producto.precio;
    document.getElementById("categoriaId").value = producto.categoria ? producto.categoria.id : "";
    document.getElementById("proveedorId").value = producto.proveedor ? producto.proveedor.id : "";
    
    document.getElementById("btnGuardar").textContent = "Actualizar Producto";
}

//eliminar producto 
async function eliminarProducto(id) {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
        try {
            const respuesta = await fetch(`${URL_API}/${id}`, {
                method: "DELETE"
            });

            if (respuesta.ok) {
                alert("Producto eliminado.");
                listarProductos();
            } else {
                alert("No se pudo eliminar el producto.");
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    }
}