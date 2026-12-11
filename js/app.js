/* ===== Estudo CLT — aplicação (JavaScript puro, sem dependências) ===== */
(function () {
  "use strict";

  const Q = window.QUESTOES || [];
  const G = (window.GLOSSARIO || []).slice().sort((a, b) => a.termo.localeCompare(b.termo, "pt-BR"));
  const T = window.TEMAS || [];
  const app = document.getElementById("app");
  const LETRAS = ["A", "B", "C", "D", "E"];

  /* ---------- Armazenamento (progresso fica no navegador) ---------- */
  const CHAVE = "estudoCLT.v1";
  function carregar() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || { respostas: {} }; }
    catch (e) { return { respostas: {} }; }
  }
  let estado = carregar();
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* modo privado: segue em memória */ }
  }
  function registrar(id, acertou) {
    const r = estado.respostas[id] || { tentativas: 0, acertos: 0, ultima: null };
    r.tentativas++; if (acertou) r.acertos++;
    r.ultima = acertou;
    estado.respostas[id] = r;
    salvar(); atualizarBadge();
  }
  const errosPendentes = () => Q.filter(q => estado.respostas[q.id] && estado.respostas[q.id].ultima === false);

  /* ---------- Utilidades ---------- */
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const embaralhar = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const temas = [...new Set(Q.map(q => q.tema))];
  const semAcento = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  /* Prepara uma questão com alternativas embaralhadas */
  function preparar(q) {
    const ordem = embaralhar(q.alternativas.map((a, i) => i));
    return { q, ordem, correta: ordem.indexOf(q.correta), escolha: null };
  }

  /* ---------- Roteamento ---------- */
  const rotas = { inicio: telaInicio, treino: telaConfig, simulado: telaConfig, erros: telaErros, glossario: telaGlossario, fichas: telaFichas };
  let sessao = null;      // treino/simulado em andamento
  let relogio = null;

  let manterSessao = false;
  function navegar() {
    if (manterSessao) { manterSessao = false; document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("ativo", a.dataset.rota === "treino")); return; }
    const rota = (location.hash.replace("#", "").split("/")[0]) || "inicio";
    clearInterval(relogio);
    document.querySelectorAll(".nav a").forEach(a => a.classList.toggle("ativo", a.dataset.rota === rota));
    document.getElementById("nav").classList.remove("aberto");
    (rotas[rota] || telaInicio)(rota);
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", navegar);

  function atualizarBadge() {
    const n = errosPendentes().length, b = document.getElementById("badgeErros");
    b.hidden = n === 0; b.textContent = n;
  }

  /* ---------- INÍCIO ---------- */
  function telaInicio() {
    const resp = Object.values(estado.respostas);
    const tent = resp.reduce((s, r) => s + r.tentativas, 0);
    const acer = resp.reduce((s, r) => s + r.acertos, 0);
    const vistas = Object.keys(estado.respostas).length;

    const linhas = temas.map(t => {
      const qs = Q.filter(q => q.tema === t);
      const feitas = qs.filter(q => estado.respostas[q.id]);
      const certas = qs.filter(q => estado.respostas[q.id] && estado.respostas[q.id].ultima);
      return `<div class="barra-linha">
        <span>${esc(t)}</span>
        <div class="barra" title="${certas.length} de ${qs.length} acertadas"><i style="width:${pct(certas.length, qs.length)}%"></i></div>
        <span class="suave pequeno">${certas.length}/${qs.length}${feitas.length && certas.length < feitas.length ? " · " + (feitas.length - certas.length) + " a revisar" : ""}</span>
      </div>`;
    }).join("");

    app.innerHTML = `
      <section class="hero">
        <div class="sobrelinha">Consolidação das Leis do Trabalho</div>
        <h1>Estude a CLT com <mark>questões comentadas</mark>, não só com leitura.</h1>
        <p>Cada alternativa explica por que está certa ou errada. Erre à vontade: os erros vão para um caderno próprio para você revisar até acertar.</p>
      </section>

      <div class="numeros">
        <div class="numero"><strong>${Q.length}</strong><span>questões comentadas</span></div>
        <div class="numero"><strong>${G.length}</strong><span>termos no glossário</span></div>
        <div class="numero"><strong>${vistas}</strong><span>questões já feitas</span></div>
        <div class="numero"><strong>${tent ? pct(acer, tent) + "%" : "—"}</strong><span>aproveitamento geral</span></div>
      </div>

      <div class="grade grade-3">
        <a class="cartao modo" href="#treino"><span class="icone">✍️</span><h3>Treino comentado</h3><p>Uma questão por vez, com a explicação de todas as alternativas logo após responder.</p><span class="ir">Começar treino →</span></a>
        <a class="cartao modo" href="#simulado"><span class="icone">⏱️</span><h3>Simulado</h3><p>Responda tudo com cronômetro, como na prova. A correção comentada aparece só no final.</p><span class="ir">Fazer simulado →</span></a>
        <a class="cartao modo" href="#erros"><span class="icone">📕</span><h3>Caderno de erros</h3><p>As questões que você errou ficam guardadas aqui até você acertá-las.</p><span class="ir">${errosPendentes().length} para revisar →</span></a>
        <a class="cartao modo" href="#glossario"><span class="icone">📖</span><h3>Glossário</h3><p>Termos técnicos com definição, artigo da lei e dica de prova. Tem modo flashcard.</p><span class="ir">Abrir glossário →</span></a>
        <a class="cartao modo" href="#fichas"><span class="icone">🗂️</span><h3>Fichas por tema</h3><p>Resumos explicados com os pontos-chave e as pegadinhas mais comuns.</p><span class="ir">Ver fichas →</span></a>
      </div>

      <section class="temas-progresso">
        <h2>Progresso por tema</h2>
        ${linhas}
      </section>

      <div class="aviso"><strong>Atenção às atualizações:</strong> a EC 141/2026 (fim da escala 6x1) e a Lei 15.371/2026 (licença-paternidade) são posteriores à 3ª edição do livro. Veja a ficha <a href="#fichas/atualizacoes">Atualizações</a> e confira no edital até que data a legislação é cobrada.</div>
      ${vistas ? `<p class="pequeno suave">Seu progresso fica salvo neste navegador. <button class="btn sec" id="zerar" style="padding:4px 12px;font-size:.82rem">Zerar progresso</button></p>` : ""}
    `;
    const z = document.getElementById("zerar");
    if (z) z.onclick = () => { if (confirm("Apagar todo o progresso salvo neste navegador?")) { estado = { respostas: {} }; salvar(); atualizarBadge(); telaInicio(); } };
  }

  /* ---------- CONFIGURAÇÃO (treino / simulado) ---------- */
  function telaConfig(modo) {
    const simulado = modo === "simulado";
    const sel = new Set(temas);
    app.innerHTML = `
      <div class="sobrelinha">${simulado ? "Modo prova" : "Modo estudo"}</div>
      <h1>${simulado ? "Simulado" : "Treino comentado"}</h1>
      <p class="suave">${simulado
        ? "Você responde todas as questões sem ver o gabarito. No final, recebe a nota e a correção comentada de cada alternativa."
        : "Responda e veja na hora por que cada alternativa está certa ou errada."}</p>
      <div class="cartao">
        <div class="campo"><label>Temas</label>
          <div class="chips" id="chips">
            ${temas.map(t => `<button class="chip" aria-pressed="true" data-t="${esc(t)}">${esc(t)}<small>${Q.filter(q => q.tema === t).length}</small></button>`).join("")}
          </div>
          <div><button class="btn sec" id="todos" style="padding:5px 12px;font-size:.85rem">Marcar/desmarcar todos</button></div>
        </div>
        <div class="linha-campos">
          <div class="campo"><label for="qtd">Quantidade de questões</label>
            <select id="qtd"><option>10</option><option selected>20</option><option>30</option><option value="0">Todas disponíveis</option></select></div>
          <div class="campo"><label for="nivel">Nível</label>
            <select id="nivel"><option value="">Todos</option><option>básico</option><option>intermediário</option><option>avançado</option></select></div>
          ${simulado ? `<div class="campo"><label for="tempo">Tempo por questão</label>
            <select id="tempo"><option value="0">Sem limite</option><option value="90">1min30</option><option value="180" selected>3 minutos (ritmo de prova)</option></select></div>` : ""}
          <div class="campo"><label for="prioridade">Priorizar</label>
            <select id="prioridade"><option value="mix">Aleatório</option><option value="novas">Questões que ainda não fiz</option><option value="erros">Questões que errei</option></select></div>
        </div>
        <p class="pequeno suave" id="disp"></p>
        <div class="acoes"><button class="btn marca" id="iniciar">Começar</button></div>
      </div>`;

    const chips = document.getElementById("chips");
    const disp = document.getElementById("disp");
    function filtradas() {
      const nivel = document.getElementById("nivel").value;
      return Q.filter(q => sel.has(q.tema) && (!nivel || q.nivel === nivel));
    }
    function atualizar() { const n = filtradas().length; disp.textContent = `${n} questão(ões) disponível(is) com esses filtros.`; document.getElementById("iniciar").disabled = n === 0; }
    chips.onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      const t = b.dataset.t; sel.has(t) ? sel.delete(t) : sel.add(t);
      b.setAttribute("aria-pressed", sel.has(t)); atualizar();
    };
    document.getElementById("todos").onclick = () => {
      const marcar = sel.size !== temas.length;
      temas.forEach(t => marcar ? sel.add(t) : sel.delete(t));
      chips.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", marcar)); atualizar();
    };
    document.getElementById("nivel").onchange = atualizar;
    atualizar();

    document.getElementById("iniciar").onclick = () => {
      let lista = embaralhar(filtradas());
      const prio = document.getElementById("prioridade").value;
      if (prio === "novas") lista.sort((a, b) => (estado.respostas[a.id] ? 1 : 0) - (estado.respostas[b.id] ? 1 : 0));
      if (prio === "erros") lista.sort((a, b) => taxaErro(b) - taxaErro(a));
      const qtd = +document.getElementById("qtd").value;
      if (qtd) lista = lista.slice(0, qtd);
      const tempo = simulado ? +document.getElementById("tempo").value * lista.length : 0;
      iniciarSessao(lista, simulado ? "simulado" : "treino", tempo);
    };
  }
  function taxaErro(q) { const r = estado.respostas[q.id]; return r ? (r.tentativas - r.acertos) / r.tentativas + (r.ultima === false ? 1 : 0) : 0; }

  /* ---------- SESSÃO ---------- */
  function iniciarSessao(lista, modo, segundos) {
    sessao = { modo, itens: lista.map(preparar), i: 0, inicio: Date.now(), limite: segundos, origem: location.hash };
    if (modo === "simulado" && segundos) {
      relogio = setInterval(() => {
        const r = restante();
        const el = document.getElementById("relogio");
        if (el) el.textContent = fmtTempo(r);
        if (r <= 0) { clearInterval(relogio); finalizar(true); }
      }, 1000);
    }
    renderQuestao();
  }
  const restante = () => Math.max(0, sessao.limite - Math.floor((Date.now() - sessao.inicio) / 1000));
  const fmtTempo = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  function htmlAlternativas(item, revelar) {
    return item.ordem.map((orig, pos) => {
      const a = item.q.alternativas[orig];
      let cls = "alt";
      if (revelar) {
        if (pos === item.correta) cls += " certa";
        else if (pos === item.escolha) cls += " errada";
      } else if (pos === item.escolha) cls += " marcada";
      return `<li><button class="${cls}" data-pos="${pos}" ${revelar ? "disabled" : ""}>
        <span class="letra">${LETRAS[pos]}</span><span>${esc(a.t)}</span>
        ${revelar ? `<span class="coment">${esc(a.c)}</span>` : ""}
      </button></li>`;
    }).join("");
  }

  function renderQuestao() {
    const s = sessao, item = s.itens[s.i], q = item.q, total = s.itens.length;
    const simulado = s.modo === "simulado";
    const revelado = !simulado && item.escolha !== null;
    const respondidas = s.itens.filter(x => x.escolha !== null).length;

    app.innerHTML = `
      <div class="questao-topo">
        <div class="progresso-q">
          <div class="pequeno suave">Questão ${s.i + 1} de ${total}${simulado ? ` · ${respondidas} respondida(s)` : ""}</div>
          <div class="barra"><i style="width:${pct(s.i + 1, total)}%"></i></div>
        </div>
        ${simulado && s.limite ? `<span class="relogio" id="relogio" aria-live="off">${fmtTempo(restante())}</span>` : ""}
      </div>
      <article class="cartao">
        <div class="etiquetas"><span class="etq tema">${esc(q.tema)}</span><span class="etq">${esc(q.artigos)}</span><span class="etq">${esc(q.nivel)}</span></div>
        <p class="enunciado">${esc(q.enunciado)}</p>
        <ul class="alternativas" id="alts">${htmlAlternativas(item, revelado)}</ul>
        <div id="fb">${revelado ? feedback(item) : ""}</div>
        <div class="acoes">
          ${s.i > 0 ? `<button class="btn sec" id="ant">← Anterior</button>` : ""}
          ${s.i < total - 1
            ? `<button class="btn" id="prox" ${!simulado && !revelado ? "disabled" : ""}>Próxima →</button>`
            : `<button class="btn marca" id="fim" ${!simulado && !revelado ? "disabled" : ""}>${simulado ? "Entregar simulado" : "Ver resultado"}</button>`}
          <button class="btn sec" id="sair">Sair</button>
        </div>
      </article>`;

    document.getElementById("alts").onclick = e => {
      const b = e.target.closest(".alt"); if (!b || b.disabled) return;
      item.escolha = +b.dataset.pos;
      if (!simulado) registrar(q.id, item.escolha === item.correta);
      renderQuestao();
      if (!simulado) { const fb = document.getElementById("fb"); fb && fb.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
    };
    const ant = document.getElementById("ant"); if (ant) ant.onclick = () => { s.i--; renderQuestao(); };
    const prox = document.getElementById("prox"); if (prox) prox.onclick = () => { s.i++; renderQuestao(); };
    const fim = document.getElementById("fim"); if (fim) fim.onclick = () => {
      const faltam = s.itens.filter(x => x.escolha === null).length;
      if (simulado && faltam && !confirm(`Há ${faltam} questão(ões) sem resposta. Entregar mesmo assim?`)) return;
      finalizar(false);
    };
    document.getElementById("sair").onclick = () => { if (confirm("Sair desta sessão? As respostas do treino já foram salvas.")) { clearInterval(relogio); sessao = null; location.hash = "#inicio"; } };
  }

  function feedback(item) {
    const ok = item.escolha === item.correta;
    return `<div class="veredito ${ok ? "ok" : "nao"}" role="status">${ok ? "✓ Você acertou." : `✗ Você marcou ${LETRAS[item.escolha]}. A resposta certa é ${LETRAS[item.correta]}.`}</div>
            <div class="explicacao"><strong>Para fixar:</strong> ${esc(item.q.explicacao)}</div>`;
  }

  function finalizar(tempoEsgotado) {
    clearInterval(relogio);
    const s = sessao;
    if (s.modo === "simulado") s.itens.forEach(x => { if (x.escolha !== null) registrar(x.q.id, x.escolha === x.correta); else registrar(x.q.id, false); });
    const certas = s.itens.filter(x => x.escolha === x.correta).length, total = s.itens.length;
    const p = pct(certas, total);
    const gasto = Math.floor((Date.now() - s.inicio) / 1000);

    const porTema = {};
    s.itens.forEach(x => { const t = x.q.tema; porTema[t] = porTema[t] || [0, 0]; porTema[t][1]++; if (x.escolha === x.correta) porTema[t][0]++; });
    const fracos = Object.entries(porTema).filter(([, v]) => v[0] / v[1] < 0.5).map(([t]) => t);

    app.innerHTML = `
      <div class="sobrelinha">${s.modo === "simulado" ? "Resultado do simulado" : "Resultado do treino"}</div>
      <h1>${p >= 70 ? "Mandou bem!" : p >= 50 ? "No caminho certo." : "Bora revisar."}</h1>
      ${tempoEsgotado ? `<div class="aviso">O tempo acabou e o simulado foi entregue automaticamente.</div>` : ""}
      <div class="cartao placar">
        <div class="anel" style="--p:${p}"><span>${p}%</span></div>
        <div>
          <p><strong>${certas}</strong> de <strong>${total}</strong> questões certas · tempo: ${fmtTempo(gasto)}</p>
          <p class="suave pequeno">${p >= 50 ? "Na 1ª fase da OAB, a aprovação exige 50% de acertos na prova inteira (que tem todas as disciplinas)." : "Leia com calma os comentários abaixo, eles explicam a lógica de cada alternativa."}</p>
          ${fracos.length ? `<p class="pequeno">Temas para reforçar: <strong>${fracos.map(esc).join(", ")}</strong>. <a href="#fichas">Ver fichas</a></p>` : ""}
        </div>
      </div>
      <div class="acoes">
        ${s.itens.some(x => x.escolha !== x.correta) ? `<button class="btn marca" id="refazer">Refazer só as que errei</button>` : ""}
        <a class="btn sec" href="#${s.modo}">Nova sessão</a>
        <a class="btn sec" href="#erros">Caderno de erros</a>
      </div>
      <h2 style="margin-top:30px">Correção comentada</h2>
      <div class="revisao">
        ${s.itens.map((x, n) => {
          const ok = x.escolha === x.correta;
          return `<details class="rev" ${ok ? "" : "open"}>
            <summary><span class="st ${ok ? "ok" : "nao"}">${ok ? "✓" : "✗"} ${n + 1}.</span><span>${esc(x.q.enunciado.slice(0, 110))}${x.q.enunciado.length > 110 ? "…" : ""}</span></summary>
            <div class="etiquetas"><span class="etq tema">${esc(x.q.tema)}</span><span class="etq">${esc(x.q.artigos)}</span></div>
            <p class="enunciado" style="font-size:1.05rem">${esc(x.q.enunciado)}</p>
            ${x.escolha === null ? `<div class="veredito nao">Sem resposta. A certa é ${LETRAS[x.correta]}.</div>` : ""}
            <ul class="alternativas">${htmlAlternativas(x, true)}</ul>
            <div class="explicacao"><strong>Para fixar:</strong> ${esc(x.q.explicacao)}</div>
          </details>`;
        }).join("")}
      </div>`;
    const r = document.getElementById("refazer");
    if (r) r.onclick = () => iniciarSessao(embaralhar(s.itens.filter(x => x.escolha !== x.correta).map(x => x.q)), "treino", 0);
  }

  /* ---------- CADERNO DE ERROS ---------- */
  function telaErros() {
    const lista = errosPendentes();
    if (!lista.length) {
      app.innerHTML = `<h1>Caderno de erros</h1><div class="cartao vazio"><div class="icone">📕</div>
        <p>${Object.keys(estado.respostas).length ? "Nenhum erro pendente. Tudo o que você errou já foi refeito e acertado!" : "Ainda vazio. Faça um treino ou simulado: toda questão errada aparece aqui."}</p>
        <a class="btn marca" href="#treino">Ir para o treino</a></div>`;
      return;
    }
    const porTema = {};
    lista.forEach(q => (porTema[q.tema] = porTema[q.tema] || []).push(q));
    app.innerHTML = `
      <div class="sobrelinha">Revisão ativa</div>
      <h1>Caderno de erros</h1>
      <p class="suave">${lista.length} questão(ões) que você errou na última tentativa. Ao acertar, ela sai daqui automaticamente.</p>
      <div class="acoes" style="margin-bottom:22px"><button class="btn marca" id="refazerTodos">Refazer todas (${lista.length})</button></div>
      ${Object.entries(porTema).map(([t, qs]) => `
        <h2 style="margin-top:22px">${esc(t)} <span class="suave pequeno">(${qs.length})</span></h2>
        <div class="grade">${qs.map(q => {
          const r = estado.respostas[q.id];
          return `<div class="cartao" style="padding:16px 18px">
            <div class="etiquetas"><span class="etq">${esc(q.artigos)}</span><span class="etq">errou ${r.tentativas - r.acertos} de ${r.tentativas}</span></div>
            <p style="margin-bottom:8px">${esc(q.enunciado)}</p>
            <details><summary class="pequeno" style="cursor:pointer;color:var(--marca);font-weight:600">Ver o ponto-chave</summary>
              <div class="explicacao">${esc(q.explicacao)}</div></details>
          </div>`;
        }).join("")}</div>`).join("")}`;
    document.getElementById("refazerTodos").onclick = () => iniciarSessao(embaralhar(lista), "treino", 0);
  }

  /* ---------- GLOSSÁRIO ---------- */
  function telaGlossario() {
    const areas = [...new Set(G.map(g => g.area))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    let area = "", busca = "", modoFlash = false, idxFlash = 0, deck = [];

    app.innerHTML = `
      <div class="sobrelinha">${G.length} termos</div>
      <h1>Glossário</h1>
      <div class="busca-glossario">
        <input type="search" id="busca" placeholder="Buscar termo, artigo ou palavra (ex.: 'aviso', '482', 'gestante')" aria-label="Buscar no glossário">
        <select id="area" aria-label="Filtrar por área"><option value="">Todas as áreas</option>${areas.map(a => `<option>${esc(a)}</option>`).join("")}</select>
        <button class="btn sec" id="modo">🃏 Modo flashcard</button>
      </div>
      <div id="conteudo"></div>`;

    const conteudo = document.getElementById("conteudo");
    const filtrar = () => G.filter(g => (!area || g.area === area) && (!busca || semAcento([g.termo, g.def, g.base, g.dica].join(" ")).includes(semAcento(busca))));

    function lista() {
      const itens = filtrar();
      if (!itens.length) { conteudo.innerHTML = `<div class="vazio">Nenhum termo encontrado para “${esc(busca)}”.</div>`; return; }
      const grupos = {};
      itens.forEach(g => { const l = semAcento(g.termo[0]).toUpperCase(); (grupos[l] = grupos[l] || []).push(g); });
      const ls = Object.keys(grupos);
      conteudo.innerHTML = `<nav class="letras" aria-label="Ir para letra">${ls.map(l => `<a href="#glossario" data-l="${l}">${l}</a>`).join("")}</nav>` +
        ls.map(l => `<h2 class="letra-sec" id="L-${l}">${l}</h2><div class="grade grade-2">${grupos[l].map(g => `
          <article class="cartao termo"><div class="etiquetas"><span class="etq tema">${esc(g.area)}</span></div>
            <h3>${esc(g.termo)}</h3><div class="base">${esc(g.base)}</div><p style="margin:0">${esc(g.def)}</p>
            ${g.dica ? `<div class="dica">${esc(g.dica)}</div>` : ""}</article>`).join("")}</div>`).join("");
      conteudo.querySelector(".letras").onclick = e => {
        const a = e.target.closest("a"); if (!a) return; e.preventDefault();
        document.getElementById("L-" + a.dataset.l).scrollIntoView({ behavior: "smooth" });
      };
    }

    function flash() {
      if (!deck.length) { conteudo.innerHTML = `<div class="vazio">Nenhum termo com esses filtros.</div>`; return; }
      const g = deck[idxFlash];
      conteudo.innerHTML = `
        <p class="suave pequeno" style="text-align:center">Cartão ${idxFlash + 1} de ${deck.length} · clique no cartão (ou aperte espaço) para virar</p>
        <div class="flash-wrap"><div class="flash" id="flash" tabindex="0" role="button" aria-label="Virar cartão">
          <div class="face frente cartao"><div class="sobrelinha">${esc(g.area)}</div><h2>${esc(g.termo)}</h2><p class="suave pequeno">O que é? Qual o artigo?</p></div>
          <div class="face verso cartao"><h3>${esc(g.termo)}</h3><div class="base" style="color:var(--marca);font-weight:600;font-size:.85rem;margin-bottom:8px">${esc(g.base)}</div>
            <p>${esc(g.def)}</p>${g.dica ? `<p class="pequeno" style="background:#fbf3e4;padding:8px 12px;border-radius:8px;margin:0"><strong style="color:var(--destaque)">Dica:</strong> ${esc(g.dica)}</p>` : ""}</div>
        </div></div>
        <div class="acoes" style="justify-content:center">
          <button class="btn sec" id="fAnt">← Anterior</button>
          <button class="btn sec" id="fMist">🔀 Embaralhar</button>
          <button class="btn" id="fProx">Próximo →</button>
        </div>`;
      const f = document.getElementById("flash");
      f.onclick = () => f.classList.toggle("virado");
      f.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); f.classList.toggle("virado"); } };
      document.getElementById("fAnt").onclick = () => { idxFlash = (idxFlash - 1 + deck.length) % deck.length; flash(); };
      document.getElementById("fProx").onclick = () => { idxFlash = (idxFlash + 1) % deck.length; flash(); };
      document.getElementById("fMist").onclick = () => { deck = embaralhar(deck); idxFlash = 0; flash(); };
      f.focus();
    }

    function render() { if (modoFlash) { deck = filtrar(); idxFlash = 0; flash(); } else lista(); }
    document.getElementById("busca").oninput = e => { busca = e.target.value.trim(); render(); };
    document.getElementById("area").onchange = e => { area = e.target.value; render(); };
    document.getElementById("modo").onclick = e => { modoFlash = !modoFlash; e.target.textContent = modoFlash ? "📄 Modo lista" : "🃏 Modo flashcard"; render(); };
    render();
  }

  /* ---------- FICHAS ---------- */
  function telaFichas() {
    const alvo = location.hash.split("/")[1];
    app.innerHTML = `
      <div class="sobrelinha">${T.length} temas</div>
      <h1>Fichas de contexto</h1>
      <p class="suave">Leia a ficha, depois treine o tema: é a combinação que fixa o conteúdo.</p>
      <div class="chips">${T.map(t => `<a class="chip" style="text-decoration:none" href="#fichas/${t.id}">${esc(t.titulo)}</a>`).join("")}</div>
      <div class="grade">${T.map(t => {
        const temaQ = mapaTemaFicha[t.id];
        const n = temaQ ? Q.filter(q => temaQ.includes(q.tema)).length : 0;
        return `<article class="cartao ficha" id="F-${t.id}">
          <h2>${esc(t.titulo)}</h2><div class="art">${esc(t.artigos)}</div>
          <p>${esc(t.resumo)}</p>
          <ul>${t.pontos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          <div class="pega"><h4>⚠ Pegadinhas</h4><ul>${t.pegadinhas.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>
          ${n ? `<div class="acoes"><button class="btn marca" data-ficha="${t.id}">Treinar este tema (${n})</button></div>` : ""}
        </article>`;
      }).join("")}</div>`;
    app.querySelectorAll("[data-ficha]").forEach(b => b.onclick = () => {
      const ts = mapaTemaFicha[b.dataset.ficha];
      manterSessao = true; location.hash = "#treino";
      iniciarSessao(embaralhar(Q.filter(q => ts.includes(q.tema))), "treino", 0);
    });
    if (alvo) { const el = document.getElementById("F-" + alvo); if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50); }
  }
  const mapaTemaFicha = {
    relacao: ["Relação de emprego"], contratos: ["Contratos de trabalho"],
    jornada: ["Jornada de trabalho", "Intervalos e descansos"], ferias: ["Férias"],
    remuneracao: ["Salário e remuneração"], alteracao: ["Alteração do contrato", "Teletrabalho"],
    extincao: ["Extinção do contrato"], estabilidades: ["Estabilidades"],
    coletivo: ["Direito coletivo", "Dano extrapatrimonial"], processo: ["Processo do trabalho", "Recursos", "Execução"],
    atualizacoes: ["Atualizações 2026"]
  };
  /* Links para a rota atual não disparam hashchange: força a navegação */
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href") === (location.hash || "#inicio") && !a.closest(".letras")) { e.preventDefault(); navegar(); }
  });

  /* ---------- Menu mobile ---------- */
  document.getElementById("menuBtn").onclick = function () {
    const nav = document.getElementById("nav"); const aberto = nav.classList.toggle("aberto");
    this.setAttribute("aria-expanded", aberto);
  };

  atualizarBadge();
  navegar();
})();
