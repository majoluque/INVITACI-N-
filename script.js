// ===============================
// CONFIGURA LA FECHA DEL EVENTO
// Formato: Año, Mes (0-11), Día, Hora, Minuto
// Ejemplo: 19 de julio de 2026 a las 3:00 PM
// ===============================

const fechaEvento = new Date(2026, 6, 19, 15, 0, 0).getTime();

const dias = document.getElementById("dias");
const horas = document.getElementById("horas");
const minutos = document.getElementById("minutos");
const segundos = document.getElementById("segundos");

const contador = setInterval(() => {

    const ahora = new Date().getTime();
    const diferencia = fechaEvento - ahora;

    if (diferencia <= 0) {

        clearInterval(contador);

        dias.innerHTML = "00";
        horas.innerHTML = "00";
        minutos.innerHTML = "00";
        segundos.innerHTML = "00";

        document.querySelector(".contador h2").innerHTML =
            "🎉 ¡Llegó el gran día! 🎉";

        return;
    }

    const d = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const h = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diferencia % (1000 * 60)) / 1000);

    dias.innerHTML = String(d).padStart(2, "0");
    horas.innerHTML = String(h).padStart(2, "0");
    minutos.innerHTML = String(m).padStart(2, "0");
    segundos.innerHTML = String(s).padStart(2, "0");

}, 1000);