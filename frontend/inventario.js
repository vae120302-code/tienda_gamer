// Bloqueo de seguridad al inicio del archivo JS
const miRol = localStorage.getItem('rol');

if (miRol !== 'administrador') {
    alert("Acceso denegado. No tienes permisos de administrador.");
    window.location.href = 'index.html';
}
async function buscarParaEditar() {
    const id = document.getElementById('buscar-id').value;
    const res = await fetch(`http://localhost:5000/api/products/${id}`);
    
    if (res.ok) {
        const p = await res.json();
        document.getElementById('edit-form').style.display = 'block';
        document.getElementById('nombre-label').innerText = p.nombre;
        document.getElementById('edit-precio').value = p.precio;
        document.getElementById('edit-stock').value = p.stock;
    } else {
        alert("Producto no encontrado");
    }
}

document.getElementById('edit-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('buscar-id').value;
    
    const datosNuevos = {
        precio: parseFloat(document.getElementById('edit-precio').value),
        stock: parseInt(document.getElementById('edit-stock').value)
    };

    const res = await fetch(`http://localhost:5000/api/products/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosNuevos)
    });

    if (res.ok) alert("Inventario actualizado correctamente");
});