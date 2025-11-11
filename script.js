// ---------------- BIENVENIDA ----------------
function bienvenida() {
    alert("💫 ¡Bienvenido/a al Portal Web!");
    let nombre = prompt("Por favor, ingrese su nombre 👩‍💻:");
    let apellido = prompt("Ahora ingrese su apellido 🌸:");
    if (!nombre || nombre.trim() === "") nombre = "Usuario";
    if (!apellido || apellido.trim() === "") apellido = "Anónimo";
    const nombreCompleto = `${nombre.trim()} ${apellido.trim()}`;
    const el = document.getElementById("nombreUsuario");
    if (el) el.innerText = nombreCompleto;
    mostrarFraseAleatoria();
    const saludoEl = document.getElementById("saludo");
    if (saludoEl) saludoEl.innerText = `💜 ¡Hola ${nombreCompleto}! Bienvenido/a al portal.`;
}

function mostrarFraseAleatoria(){
    const frases = [
        "🚀 Nunca dejes de aprender, la tecnología te espera.",
        "🌸 La creatividad es tu mejor herramienta.",
        "💻 Cada clic te acerca a algo nuevo.",
        "🌈 El código también puede ser arte."
    ];
    const f = frases[Math.floor(Math.random()*frases.length)];
    const frag = document.getElementById('frase');
    if (frag) frag.innerText = f;
}

// ---------------- GALERÍA ----------------
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.galeria img').forEach(img => {
        const original = img.src;
        const hover = img.getAttribute('data-hover');
        if (hover) {
            img.addEventListener('mouseover', () => img.src = hover);
            img.addEventListener('mouseout', () => img.src = original);
        }
    });
});

// ---------------- EDAD ----------------
function pedirEdad() {
    if (!document.body.classList.contains('page-gallery')) return;
    let edad = prompt("¿Cuál es tu edad? 🎂");
    if (!edad) return;
    edad = edad.trim();
    if (!/^[0-9]{1,3}$/.test(edad)) { alert('⚠️ Por favor ingresa una edad válida.'); return; }
    edad = parseInt(edad,10);
    alert(edad>20?'🌟 Eres mayor de 20 años, ¡una mente brillante!':'🌼 Aún eres joven, ¡aprovecha para aprender!');
}

// ---------------- VALIDACIÓN NÚMEROS ----------------
function esNumeroValido(valor) {
    return /^-?\d+(\.\d+)?$/.test(valor.trim());
}

// ---------------- OPERACIONES ----------------
function calcular(tipo) {
    const resultadoEl = document.getElementById('resultado');
    if (resultadoEl) resultadoEl.innerText = '📊 Resultado: Calculando...';

    let n1 = prompt('Ingrese el primer número:');
    if (n1 === null) { if (resultadoEl) resultadoEl.innerText = '📊 Resultado: —'; return; }
    let n2 = prompt('Ingrese el segundo número:');
    if (n2 === null) { if (resultadoEl) resultadoEl.innerText = '📊 Resultado: —'; return; }

    if (!esNumeroValido(n1) || !esNumeroValido(n2)) {
        alert('⚠️ Por favor ingrese solo números válidos.');
        if (resultadoEl) resultadoEl.innerText = '📊 Resultado: Entrada inválida.';
        return;
    }

    n1 = parseFloat(n1);
    n2 = parseFloat(n2);
    let resultado;
    switch (tipo) {
        case 'suma': resultado = n1+n2; break;
        case 'division': 
            if(n2===0){ alert('🚫 No se puede dividir entre cero.'); if(resultadoEl) resultadoEl.innerText='📊 Resultado: Error'; return; }
            resultado = n1/n2; break;
        case 'promedio': resultado=(n1+n2)/2; break;
        case 'mayor': resultado=n1===n2?'Los números son iguales':n1>n2?`${n1} es mayor que ${n2}`:`${n2} es mayor que ${n1}`; break;
        default: resultado='Operación no válida';
    }

    if(resultadoEl){
        resultadoEl.innerText=`📊 Resultado: ${resultado}`;
        resultadoEl.classList.remove('resultado-anim'); void resultadoEl.offsetWidth; resultadoEl.classList.add('resultado-anim');
    } else alert(`📊 Resultado: ${resultado}`);
}

function mostrarMensajeCierre(){ alert('💜 Gracias por visitar el portal. ¡Hasta pronto!'); }

// ---------- Ejecutar bienvenida y edad ----------
if(document.body.classList.contains('page-main')) window.addEventListener('load',()=>setTimeout(bienvenida,300));
if(document.body.classList.contains('page-gallery')) window.addEventListener('load',()=>setTimeout(pedirEdad,350));

// ---------- Animación resultado ----------
document.addEventListener('DOMContentLoaded',()=>{
    const style=document.createElement('style');
    style.innerHTML='.resultado-anim{animation:pop 0.6s ease}@keyframes pop{0%{transform:scale(.96)}50%{transform:scale(1.06)}100%{transform:scale(1)}}';
    document.head.appendChild(style);
});

// ---------- Partículas de fondo ----------
const canvas = document.getElementById('particles');
if(canvas){
    const ctx = canvas.getContext('2d');
    let width=canvas.width=window.innerWidth;
    let height=canvas.height=window.innerHeight;
    window.addEventListener('resize',()=>{width=canvas.width=window.innerWidth;height=canvas.height=window.innerHeight;});
    const particles=[];
    for(let i=0;i<80;i++){particles.push({x:Math.random()*width,y:Math.random()*height,r:Math.random()*2+1,speed:Math.random()*1+0.2})}
    function animate(){
        ctx.clearRect(0,0,width,height);
        particles.forEach(p=>{
            ctx.beginPath();
            ctx.arc(p.x,p.y,p.r,0,2*Math.PI);
            ctx.fillStyle='rgba(138,43,226,0.4)';
            ctx.fill();
            p.y-=p.speed;
            if(p.y<0)p.y=height;
        });
        requestAnimationFrame(animate);
    }
    animate();
}
