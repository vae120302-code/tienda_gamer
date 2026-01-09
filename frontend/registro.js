document.getElementById('registro-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const datos = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value,
        direccion: {
            calle: document.getElementById('calle').value,
            cp: document.getElementById('cp').value,
            ciudad: document.getElementById('ciudad').value
        },
        pago: {
            titular: document.getElementById('titular').value,
            numero: document.getElementById('tarjeta').value
        }
    };

    try {
        const res = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        });

        const result = await res.json();
        alert(result.mensaje);
        
        if(res.ok) {
            // REDIRECCIÓN CORREGIDA
            window.location.href = 'cuenta.html'; 
        }
    } catch (error) {
        alert("Error de conexión con el servidor");
    }
});