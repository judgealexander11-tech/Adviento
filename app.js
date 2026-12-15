const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

// Guardado (si el navegador no lo permite, simplemente no recuerda)
const guarda = (k, v) => { try { localStorage.setItem("adv_" + k, JSON.stringify(v)); } catch (e) {} };
const lee = (k, def) => { try { return JSON.parse(localStorage.getItem("adv_" + k)) ?? def; } catch (e) { return def; } };

let abiertas = lee("abiertas", []);
let prueba = new URLSearchParams(location.search).has("prueba");

// Una casilla está libre en su día de diciembre (de enero a junio, todas abiertas)
function libre(n) {
  if (prueba) return true;
  const h = new Date(), m = h.getMonth();
  return m === 11 ? h.getDate() >= n : m < 6;
}

const descarga = d => d.descargable && d.archivo
  ? `<a class="btn sec" href="${esc(d.archivo)}" download>Descargar</a>` : "";

const TIPOS = {
  carta: (d, el) => el.innerHTML = `<div class="papel">${esc(d.texto)}</div>`,
  curiosidad: (d, el) => el.innerHTML = `<p class="curio">✨ ${esc(d.texto)}</p>`,
  tarea: (d, el) => {
    el.innerHTML = `<p class="curio">${esc(d.texto)}</p><label class="chk"><input type="checkbox"> ¡Hecho!</label>`;
    const c = el.querySelector("input");
    c.checked = lee("tarea" + d.dia, false);
    c.onchange = () => guarda("tarea" + d.dia, c.checked);
  },
  imagen: (d, el) => el.innerHTML =
    `<figure><img src="${esc(d.archivo)}" alt="${esc(d.pie)}"><figcaption>${esc(d.pie)}</figcaption></figure>` + descarga(d),
  audio: (d, el) => el.innerHTML = `<audio controls src="${esc(d.archivo)}"></audio>` + descarga(d),
  video: (d, el) => el.innerHTML = `<video controls playsinline src="${esc(d.archivo)}"></video>` + descarga(d),

  acertijo: (d, el) => {
    el.innerHTML = `<p>${esc(d.pregunta)}</p><input type="text" placeholder="Tu respuesta">
      <button class="accion">Comprobar</button><button class="accion sec">Pista</button><p class="msg"></p>`;
    const [ok, pista] = el.querySelectorAll("button"), msg = el.querySelector(".msg"), inp = el.querySelector("input");
    ok.onclick = () => msg.textContent = d.respuestas.some(r => norm(r) === norm(inp.value))
      ? "🎉 " + (d.final || "¡Correcto!") : "Casi… prueba otra vez 💫";
    pista.onclick = () => msg.textContent = "💡 " + (d.pista || "Sin pista esta vez");
    inp.onkeydown = e => { if (e.key === "Enter") ok.click(); };
  },

  cuestionario: (d, el) => {
    let i = 0, puntos = 0;
    const paso = () => {
      if (i >= d.preguntas.length) {
        el.innerHTML = `<p class="curio">Has acertado ${puntos} de ${d.preguntas.length} 💖</p>`;
        return;
      }
      const q = d.preguntas[i];
      el.innerHTML = `<p><b>${i + 1}/${d.preguntas.length}</b> ${esc(q.p)}</p>` +
        q.o.map((o, j) => `<button class="op" data-j="${j}">${esc(o)}</button>`).join("");
      el.querySelectorAll(".op").forEach(b => b.onclick = () => {
        const acierto = +b.dataset.j === q.c;
        if (acierto) puntos++;
        b.classList.add(acierto ? "ok" : "mal");
        el.querySelectorAll(".op").forEach(x => x.disabled = true);
        setTimeout(() => { i++; paso(); }, 800);
      });
    };
    paso();
  },

  preguntas: (d, el) => {
    const clave = "resp" + d.dia;
    const guardadas = lee(clave, []);
    el.innerHTML = d.preguntas.map((p, i) =>
      `<p><b>${i + 1}.</b> ${esc(p)}</p><textarea rows="3" placeholder="Escribe aquí…">${esc(guardadas[i] || "")}</textarea>`
    ).join("") + `<button class="accion">Compartir mis respuestas</button><p class="msg"></p>`;
    const areas = [...el.querySelectorAll("textarea")], msg = el.querySelector(".msg");
    areas.forEach(a => a.oninput = () => guarda(clave, areas.map(x => x.value)));
    el.querySelector("button").onclick = async () => {
      const texto = `${CONFIG.titulo} · Día ${d.dia}\n\n` +
        d.preguntas.map((p, i) => `${p}\n→ ${areas[i].value || "(sin respuesta)"}`).join("\n\n");
      if (CONFIG.whatsapp) { window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank"); return; }
      if (navigator.share) { try { await navigator.share({ text: texto }); return; } catch (e) { if (e.name === "AbortError") return; } }
      try { await navigator.clipboard.writeText(texto); msg.textContent = "Copiado, ya puedes pegarlo en un mensaje 💌"; }
      catch (e) { msg.textContent = "No se ha podido copiar."; }
    };
  },

  enlace: (d, el) => {
    el.innerHTML = `<p class="curio">${esc(d.texto)}</p>` +
      `<a class="btn regalo" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.boton || "Abrir mi regalo 🎁")}</a>`;
  },
  
  puzzle: (d, el) => {
    // Puzzle deslizante 3x3; la ficha 8 es el hueco
    const t = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const resuelto = () => t.every((v, i) => v === i);
    const mover = p => {
      const e = t.indexOf(8);
      if (Math.abs((p / 3 | 0) - (e / 3 | 0)) + Math.abs(p % 3 - e % 3) !== 1) return false;
      [t[p], t[e]] = [t[e], t[p]];
      return true;
    };
    do { for (let k = 0; k < 300; k++) mover(Math.random() * 9 | 0); } while (resuelto());
    el.innerHTML = `<p>Ordena las piezas para ver la imagen.</p><div class="tablero"></div><p class="msg"></p>`;
    const tab = el.querySelector(".tablero"), msg = el.querySelector(".msg");
    const pinta = () => {
      const fin = resuelto();
      tab.innerHTML = t.map((v, p) => v === 8 && !fin ? `<button class="ficha vacia" disabled></button>` :
        `<button class="ficha" data-p="${p}" style="background-image:url('${esc(d.archivo)}');background-position:${v % 3 * 50}% ${(v / 3 | 0) * 50}%"><span>${v + 1}</span></button>`).join("");
      msg.textContent = fin ? "🎉 ¡Lo has conseguido!" : "";
      if (!fin) tab.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { if (mover(+b.dataset.p)) pinta(); });
    };
    pinta();
  }
};

function abre(d) {
  $("#t-dia").textContent = "Día " + d.dia;
  $("#t-titulo").textContent = d.titulo || "";
  (TIPOS[d.tipo] || TIPOS.carta)(d, $("#t-cuerpo"));
  $("#velo").hidden = false;
  $("#cerrar").focus();
  if (!abiertas.includes(d.dia)) { abiertas.push(d.dia); guarda("abiertas", abiertas); }
  rejilla();
}
const cierra = () => { $("#velo").hidden = true; $("#t-cuerpo").innerHTML = ""; };

function rejilla() {
  $("#progreso").textContent = `${abiertas.length} de ${DIAS.length} casillas abiertas`;
  $("#rejilla").innerHTML = "";
  DIAS.forEach(d => {
    const b = document.createElement("button");
    const l = libre(d.dia), a = abiertas.includes(d.dia);
    b.className = "casilla " + (a ? "abierta" : l ? "libre" : "bloqueada") + (d.especial ? " especial" : "");
    b.innerHTML = `${d.dia}<small>${a ? "🎁" : l ? "✨" : "🔒"}</small>`;
    b.setAttribute("aria-label", `Día ${d.dia}${l ? "" : " (aún cerrada)"}`);
    b.onclick = () => {
      if (l) return abre(d);
      b.classList.remove("tiembla"); void b.offsetWidth; b.classList.add("tiembla");
    };
    $("#rejilla").appendChild(b);
  });
}

// Inicio
$("#titulo").textContent = CONFIG.titulo;
$("#para").textContent = CONFIG.para;
$("#firma").textContent = CONFIG.firma;
document.title = CONFIG.titulo;
$("#cerrar").onclick = cierra;
$("#velo").onclick = e => { if (e.target.id === "velo") cierra(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") cierra(); });
rejilla();

// Nieve suave
for (let i = 0; i < 30; i++) {
  const c = document.createElement("span");
  c.className = "copo"; c.textContent = "❄";
  c.style.left = Math.random() * 100 + "%";
  c.style.fontSize = 8 + Math.random() * 12 + "px";
  c.style.animationDuration = 8 + Math.random() * 10 + "s";
  c.style.animationDelay = -Math.random() * 15 + "s";
  $("#nieve").appendChild(c);
}
