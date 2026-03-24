const baseDatosDispositivos = [
  { id: 1, nombre: "Hub", capa: "Capa 1 - Física", desc: "Es un repetidor multipuertos.", img: "img/1.png" },
  { id: 2, nombre: "Repetidor", capa: "Capa 1 - Física", desc: "Amplifica la señal.", img: "img/2.png" },
  { id: 3, nombre: "Patch Panel", capa: "Capa 1 - Física", desc: "Organiza cables.", img: "img/3.png" },
  { id: 4, nombre: "Módem", capa: "Capa 2 - Enlace de Datos", desc: "Convierte señales.", img: "img/4.png" },
  { id: 5, nombre: "Switch", capa: "Capa 2 - Enlace de Datos", desc: "Conecta dispositivos.", img: "img/5.png" },
  { id: 6, nombre: "Tarjeta de Red", capa: "Capa 2", desc: "Interfaz de red.", img: "img/6.png" },
  { id: 7, nombre: "Access Point", capa: "Capa 2", desc: "WiFi.", img: "img/7.png" },
  { id: 8, nombre: "Router", capa: "Capa 3", desc: "Enruta datos.", img: "img/8.png" },
  { id: 9, nombre: "Firewall", capa: "Capas 3-5", desc: "Filtra tráfico.", img: "img/9.png" },
  { id: 10, nombre: "Gateway", capa: "Capa 4", desc: "Controla flujo.", img: "img/10.png" },
  { id: 11, nombre: "Firewall Estado", capa: "Capas 4-5", desc: "Inspección de paquetes.", img: "img/11.png" },
  { id: 12, nombre: "SBC", capa: "Capa 5", desc: "Protege voz.", img: "img/12.png" },
  { id: 13, nombre: "NetBIOS", capa: "Capa 5", desc: "Comunicación.", img: "img/13.png" },
  { id: 14, nombre: "Nodo Sync", capa: "Capa 5", desc: "Checkpoints.", img: "img/14.png" },
  { id: 15, nombre: "TLS Hardware", capa: "Capa 6", desc: "Cifrado.", img: "img/15.png" },
  { id: 16, nombre: "WAF", capa: "Capa 7", desc: "Protege web.", img: "img/16.png" },
  { id: 17, nombre: "DNS/DHCP", capa: "Capa 7", desc: "IPs y dominios.", img: "img/17.png" }
];

let tarjeta1 = null;
let tarjeta2 = null;
let bloqueado = false;

const tablero = document.getElementById("tablero");

function iniciarJuego(pares) {
  tablero.innerHTML = "";
  tarjeta1 = null;
  tarjeta2 = null;
  bloqueado = false;

  let seleccion = baseDatosDispositivos.slice(0, pares);
  let mazo = [...seleccion, ...seleccion];

  mazo.sort(() => Math.random() - 0.5);

  mazo.forEach(d => {
    const card = document.createElement("div");
    card.classList.add("tarjeta");

    card.innerHTML = `
      <div class="tarjeta-inner">
        <div class="tarjeta-dorso">?</div>
        <div class="tarjeta-cara">
          <img src="${d.img}">
        </div>
      </div>
    `;

    card.addEventListener("click", () => voltear(card, d));
    tablero.appendChild(card);
  });
}

function voltear(card, data) {
  if (bloqueado || card.classList.contains("encontrada") || card === tarjeta1?.card) return;

  card.classList.add("volteada");

  if (!tarjeta1) {
    tarjeta1 = { card, data };
    return;
  }

  tarjeta2 = { card, data };
  verificar();
}

function verificar() {
  bloqueado = true;

  if (tarjeta1.data.id === tarjeta2.data.id) {
    tarjeta1.card.classList.add("encontrada");
    tarjeta2.card.classList.add("encontrada");

    setTimeout(() => {
      mostrarInfo(tarjeta1.data);
    }, 400);

  } else {
    setTimeout(() => {
      tarjeta1.card.classList.remove("volteada");
      tarjeta2.card.classList.remove("volteada");
      reset();
    }, 700);
  }
}

function reset() {
  tarjeta1 = null;
  tarjeta2 = null;
  bloqueado = false;
}

function mostrarInfo(d) {
  document.getElementById("modal-titulo").textContent = d.nombre;
  document.getElementById("modal-capa").textContent = d.capa;
  document.getElementById("modal-desc").textContent = d.desc;

  document.getElementById("infoModal").style.display = "flex";
}

function cerrarModal() {
  document.getElementById("infoModal").style.display = "none";
  reset(); 
}

iniciarJuego(17);