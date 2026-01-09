// 1. Función para cargar productos (Soporta Filtros y ahora Calificaciones)
async function cargarProductos() {
    const contenedor = document.getElementById('contenedor-productos');
    const categoria = document.getElementById('filtro-categoria').value; 
    
    try {
        let url = 'http://localhost:5000/api/products';
        if (categoria) {
            url += `?categoria=${categoria}`;
        }

        const res = await fetch(url);
        const productos = await res.json();
        
        contenedor.innerHTML = ""; 

        if (productos.length === 0) {
            contenedor.innerHTML = "<p style='text-align:center;'>No hay productos en esta categoría.</p>";
            return;
        }

        productos.forEach(p => {
            const card = document.createElement('div');
            card.className = 'card';
            
            const fotos = p.imagenes || [];
            const imagenUrl = (fotos.length > 0) ? fotos[0] : 'https://via.placeholder.com/150?text=Sin+Imagen';

            // --- Lógica de Estrellas ---
            const ratingPromedio = Math.round(p.rating || 0);
            let estrellasHTML = "";
            for (let i = 1; i <= 5; i++) {
                estrellasHTML += i <= ratingPromedio ? "⭐" : "☆";
            }

            card.innerHTML = `
                <img src="${imagenUrl}" alt="${p.nombre}">
                <h3>${p.nombre}</h3>
                
                <div class="rating-box" style="margin-bottom: 10px;">
                    <span style="color: #ffcc00; font-size: 1.2rem;">${estrellasHTML}</span>
                    <span style="color: #888; font-size: 0.8rem;">(${p.numCalificaciones || 0})</span>
                </div>

                <p class="precio">$${p.precio.toFixed(2)}</p>
                <p class="stock">Disponibles: ${p.stock}</p>
                
                <div style="display: flex; flex-direction: column; gap: 10px;">
                    <button onclick="agregarAlCarrito(${p.id}, '${p.nombre}', ${p.precio})" style="background: #00ff41; color: black; border: none; padding: 10px; font-weight: bold; cursor: pointer; border-radius: 5px;">
                        🛒 Agregar al Carrito
                    </button>
                    
                    <button onclick="calificarProducto(${p.id}, '${p.nombre}')" style="background: transparent; color: #ffcc00; border: 1px solid #ffcc00; padding: 5px; cursor: pointer; border-radius: 5px; font-size: 0.8rem;">
                        ⭐ Calificar Producto
                    </button>
                </div>
            `;
            contenedor.appendChild(card);
        });
    } catch (error) {
        console.error("Error:", error);
        contenedor.innerHTML = "<p>Error al conectar con la tienda.</p>";
    }
}

// 2. Función para Calificar (Nueva)
async function calificarProducto(id, nombre) {
    const puntos = prompt(`¿Cuántas estrellas le das a ${nombre}? (Ingresa un número del 1 al 5)`);
    const valor = parseInt(puntos);

    if (valor >= 1 && valor <= 5) {
        try {
            const res = await fetch(`http://localhost:5000/api/products/${id}/calificar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ puntuacion: valor })
            });

            if (res.ok) {
                alert("¡Gracias por tu valoración! Actualizando catálogo...");
                cargarProductos(); // Recarga la lista para mostrar el nuevo promedio
            }
        } catch (error) {
            alert("Error al conectar con el servidor.");
        }
    } else if (puntos !== null) {
        alert("Por favor, ingresa un número válido del 1 al 5.");
    }
}

// 3. Función para Agregar al Carrito
function agregarAlCarrito(id, nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    carrito.push({ id, nombre, precio });
    localStorage.setItem('carrito', JSON.stringify(carrito));
    alert(`✅ ${nombre} agregado al carrito`);
}

window.onload = cargarProductos;