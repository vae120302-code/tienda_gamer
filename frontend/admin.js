// 1. Bloqueo de seguridad: Solo permite entrar si el rol es 'administrador'
const miRol = localStorage.getItem('rol');

if (miRol !== 'administrador') {
    alert("Acceso denegado. No tienes permisos de administrador.");
    window.location.href = 'index.html';
}

// 2. Función para cargar Reportes de Ventas (REQUERIMIENTO DE RÚBRICA)
async function cargarReportes() {
    try {
        const res = await fetch('http://localhost:5000/api/products/reportes/ventas');
        const data = await res.json();

        // Inserta los valores en la tabla del HTML
        document.getElementById('ventas-hoy').innerText = `$${data.hoy.toFixed(2)}`;
        document.getElementById('ventas-mes').innerText = `$${data.mes.toFixed(2)}`;
    } catch (error) {
        console.error("Error al cargar reportes:", error);
    }
}

// Ejecutar al cargar la página
cargarReportes();

// 3. Lógica para Guardar Productos (Tu código original mejorado)
document.getElementById('producto-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const imagenesTexto = document.getElementById('imagenes').value;
    const imagenesArray = imagenesTexto ? imagenesTexto.split(',').map(url => url.trim()) : [];

    const producto = {
        nombre: document.getElementById('nombre').value,
        precio: parseFloat(document.getElementById('precio').value),
        stock: parseInt(document.getElementById('stock').value),
        categoria: document.getElementById('categoria').value,
        entregaEstimada: parseInt(document.getElementById('entrega').value),
        imagenes: imagenesArray
    };

    try {
        const res = await fetch('http://localhost:5000/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(producto)
        });

        const result = await res.json();
        alert(result.mensaje);
        
        if(res.ok) {
            alert(result.mensaje);
            document.getElementById('producto-form').reset();
            cargarReportes();
            // Opcional: recargar reportes si la venta afecta el inventario
        }
    } catch (error) {
        alert("Error: No se pudo conectar con el servidor.");
    }
});