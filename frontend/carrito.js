function renderizarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const contenedor = document.getElementById('lista-items');
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>Tu carrito está vacío. ¡Ve al catálogo por algo de hardware!</p>";
        return;
    }

    contenedor.innerHTML = carrito.map((item, index) => {
        total += item.precio;
        return `
            <div class="item-carrito">
                <span>${item.nombre}</span>
                <span>$${item.precio.toFixed(2)}</span>
            </div>
        `;
    }).join('');

    document.getElementById('total-precio').innerText = `$${total.toFixed(2)}`;
}

async function finalizarCompra() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    if (carrito.length === 0) return alert("No hay productos en el carrito");

    try {
        // Enviamos el carrito al backend para validar STOCK y crear el PEDIDO
        const res = await fetch('http://localhost:5000/api/products/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items: carrito })
        });

        const result = await res.json();

        if (res.ok) {
            alert("✅ ¡Gracias por tu compra! El stock ha sido actualizado.");
            localStorage.removeItem('carrito'); // Limpiamos el carrito tras el éxito
            window.location.href = 'catalogo.html'; // Regresamos al catálogo
        } else {
            alert("❌ Error: " + result.mensaje); // Ejemplo: "Sin stock de Mouse Gamer"
        }
    } catch (error) {
        alert("Error al conectar con el servidor.");
    }
}

function vaciarCarrito() {
    localStorage.removeItem('carrito');
    renderizarCarrito();
}

// Dibujar el carrito al abrir la página
renderizarCarrito();