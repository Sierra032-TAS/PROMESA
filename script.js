function mostrar(num) {
    // Ocultar menú y título principal
    document.getElementById('menu').style.display = 'none';
    document.getElementById('titulo').style.display = 'none';
    
    // Mostrar la sección seleccionada
    document.getElementById('seccion' + num).style.display = 'block';
}

function volver() {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.content-section');
    secciones.forEach(s => s.style.display = 'none');
    
    // Detener música al salir de la sección de Spotify
    const audio = document.getElementById('miCancion');
    audio.pause();
    document.getElementById('statusText').innerText = "▶ TOCA LA IMAGEN PARA ESCUCHAR";
    document.getElementById('statusText').style.color = "#1DB954";

    // Volver a mostrar el menú principal
    document.getElementById('menu').style.display = 'grid';
    document.getElementById('titulo').style.display = 'block';
}

function toggleMusic() {
    const audio = document.getElementById('miCancion');
    const status = document.getElementById('statusText');
    
    if (audio.paused) {
        audio.play();
        status.innerText = "⏸ SONANDO: LAS ESCONDIDAS";
        status.style.color = "#1DB954";
    } else {
        audio.pause();
        status.innerText = "▶ PAUSADO";
        status.style.color = "#fff";
    }
}