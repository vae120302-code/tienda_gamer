document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault(); // ESTO EVITA QUE LA PÁGINA SE RECARGUE

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        const result = await res.json();

        if (res.ok) {
            localStorage.setItem('token', result.token);
            localStorage.setItem('rol', result.rol);

            alert("¡Bienvenido!");
            
            // Redirección según el rol guardado en pgAdmin
            if (result.rol === 'administrador') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'catalogo.html';
            }
        } else {
            alert(result.mensaje);
        }
    } catch (error) {
        alert("Error de conexión con el servidor");
    }
});