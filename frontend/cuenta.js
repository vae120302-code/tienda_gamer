// Este mensaje aparecerá en la consola (F12) si el archivo se lee bien
console.log("Sistema de Acceso GamerX Cargado");

document.getElementById('login-form').addEventListener('submit', async (e) => {
    // ESTA LÍNEA ES VITAL: Evita que la página se recargue y borre los datos
    e.preventDefault(); 
    
    console.log("Botón presionado, enviando datos...");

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
            console.log("Respuesta del servidor OK");
            localStorage.setItem('token', result.token);
            localStorage.setItem('rol', result.rol);

            alert("✅ " + result.mensaje);
            
            // Redirección forzada
            window.location.assign('catalogo.html'); 
        } else {
            alert("❌ " + result.mensaje);
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        alert("⚠️ El servidor no responde. ¿Está encendido el backend?");
    }
});