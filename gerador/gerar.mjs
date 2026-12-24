// Gera todos os SVGs do README. Para mudar um texto: edite aqui e rode `npm run build`.
import { cor, texto, largura, paragrafo, icone, malha, seta, cota, salvar } from './base.mjs';

const SENO = 'cubic-bezier(.3642,0,.6358,1)'; // ida e volta com esta curva imita um seno, daí a órbita redonda
const SUAVE = 'cubic-bezier(.65,0,.15,1)';

/* ---------- Topo: nome + disco de corte com as tecnologias em órbita ---------- */

// Disco diamantado: segmentos retos na borda, separados por rasgos curtos.
const cssDisco = '.disco{animation:gira 48s linear infinite}@keyframes gira{to{transform:rotate(360deg)}}';
function disco(fundo) {
  let rasgos = '';
  for (let i = 0; i < 14; i++) rasgos += `<path d="M0-64V-50" stroke="${fundo}" stroke-width="4" transform="rotate(${(i * 360 / 14).toFixed(2)})"/>`;
  const furos = [45, 135, 225, 315].map((g) => `<path d="M-9-31A32 32 0 0 1 9-31L5-22A23 23 0 0 0-5-22Z" fill="${cor.preto}" transform="rotate(${g})"/>`).join('');
  return `<g class="disco"><circle r="61" fill="${cor.verde}"/><circle r="49" fill="none" stroke="${cor.preto}" stroke-width="1.6"/>${rasgos}${furos}<circle r="13" fill="${cor.preto}"/><circle r="5" fill="${cor.verde}"/></g>`;
}

function orbitas(cx, cy, k = 1) {
  const giro = -16;
  const aneis = [
    { rx: 114, ry: 40, T: 16, r: 17, itens: ['typescript'] },
    { rx: 162, ry: 94, T: 27, r: 20, itens: ['react', 'python'] },
    { rx: 207, ry: 146, T: 42, r: 21, itens: ['postgresql', 'docker', 'nextdotjs'] },
  ];
  const estilos = [[cor.gelo, cor.marinho], [cor.preto, cor.gelo], [cor.verde, cor.preto]];
  let css = `${cssDisco}
@keyframes frente{0%{opacity:0}25%{opacity:1}75%{opacity:0}}@keyframes fundo{0%{opacity:1}25%{opacity:0}75%{opacity:1}}`;
  let fundo = '', frente = '', linhas = '', n = 0;
  aneis.forEach((a, i) => {
    linhas += `<ellipse rx="${a.rx}" ry="${a.ry}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.2"/>`;
    css += `@keyframes x${i}{from{transform:translateX(${-a.rx}px)}to{transform:translateX(${a.rx}px)}}@keyframes y${i}{from{transform:translateY(${-a.ry}px) scale(.8)}to{transform:translateY(${a.ry}px) scale(1.12)}}`;
    a.itens.forEach((nome, j) => {
      const fase = a.T * (j / a.itens.length + 0.12 + i * 0.09);
      const ang = 2 * Math.PI * (fase / a.T); // posição parada, para quem desliga animações
      const px = -a.rx * Math.cos(ang - Math.PI / 2), py = -a.ry * Math.cos(ang);
      const [bola, traco] = estilos[n % 3];
      css += `.x${n}{transform:translateX(${px.toFixed(1)}px);animation:x${i} ${a.T / 2}s ${SENO} ${(-fase + a.T / 4 - a.T).toFixed(2)}s infinite alternate}.y${n}{transform:translateY(${py.toFixed(1)}px);animation:y${i} ${a.T / 2}s ${SENO} ${(-fase - a.T).toFixed(2)}s infinite alternate}.f${n}{opacity:${py > 0 ? 1 : 0};animation:frente ${a.T}s step-end ${(-fase - a.T).toFixed(2)}s infinite}.b${n}{opacity:${py > 0 ? 0 : 1};animation:fundo ${a.T}s step-end ${(-fase - a.T).toFixed(2)}s infinite}`;
      const planeta = (lado) => `<g class="${lado}${n}"><g class="x${n}"><g class="y${n}"><g transform="rotate(${-giro})"><circle r="${a.r}" fill="${bola}"/>${icone(nome, 0, 0, a.r * 1.05, traco)}</g></g></g></g>`;
      fundo += planeta('b');
      frente += planeta('f');
      n++;
    });
  });
  const eixos = `<path d="M-222 0H222M0-178V178" stroke="#fff" stroke-opacity=".5" stroke-dasharray="16 5 3 5"/>`;
  return { css, corpo: `<g transform="translate(${cx} ${cy}) scale(${k})">${eixos}<g transform="rotate(${giro})">${linhas}${fundo}</g>${disco(cor.azul)}<g transform="rotate(${giro})">${frente}</g></g>` };
}

const altTopo = 'Gabriel Ceron Bianchi, desenvolvedor full stack. Um disco de corte de pedra gira no centro, com TypeScript, React, Python, PostgreSQL, Docker e Next.js em órbita.';
const nomeTopo = (x, y, tam, passo) => ['Gabriel', 'Ceron', 'Bianchi'].map((s, i) => texto(s, x - tam * 0.05, y + i * passo, tam, { peso: 800 })).join('');
{
  const o = orbitas(621, 210, 0.95);
  salvar('topo', 846, 420, altTopo, o.css, `<rect x="396" width="450" height="420" fill="${cor.azul}"/>${malha(396, 0, 450, 420)}${o.corpo}
${nomeTopo(34, 112, 116, 95)}<rect x="34" y="336" width="34" height="6" fill="${cor.verde}"/>${texto('Desenvolvedor full stack', 34, 376, 27, { peso: 600 })}`);
}
{
  const o = orbitas(208, 176, 0.88);
  salvar('topo-celular', 416, 656, altTopo, o.css, `<rect width="416" height="352" fill="${cor.azul}"/>${malha(0, 0, 416, 352)}${o.corpo}
${nomeTopo(26, 446, 88, 71)}${texto('Desenvolvedor full stack', 26, 630, 24, { peso: 600, fill: cor.verde })}`);
}

/* ---------- Botões de contato ---------- */

for (const [arq, rotulo, fundo, tinta] of [['linkedin', 'LinkedIn', cor.verde, cor.preto]])
  salvar(`botao-${arq}`, 196, 52, rotulo, `.s{animation:s 1.8s ${SENO} infinite alternate}@keyframes s{to{transform:translateX(5px)}}`,
    `<rect width="196" height="52" fill="${fundo}"/>${texto(rotulo, 22, 33.5, 21, { peso: 600, fill: tinta })}<g class="s">${seta(152, 26, tinta, 6)}</g>`);

/* ---------- Ilustrações dos projetos (416 x 200) ---------- */

function corte() {
  const [x, y, w, h] = [58, 30, 300, 128], vx = 172, hy = 98; // chapa e as duas linhas de corte
  const veios = `<rect x="${x - 1}" y="${y - 1}" width="${w + 2}" height="${h + 2}" fill="${cor.gelo}"/><path d="M40 120C110 60 150 130 210 80S330 70 380 20M50 60C120 40 130 90 200 130S310 110 370 150M250 20C240 60 290 90 280 170" fill="none" stroke="#9db4e6" stroke-width="2.2"/><path d="M60 145C130 110 180 160 240 120S320 40 370 60M130 20C140 70 90 90 100 165" fill="none" stroke="#c3d2f3" stroke-width="5"/>`;
  const partes = [[x, y, vx - x, h, -13, 0], [vx, y, x + w - vx, hy - y, 13, -11], [vx, hy, x + w - vx, y + h - hy, 13, 11]];
  const css = `.serra{transform:translate(${vx}px,${y - 14}px);animation:serra 11s infinite}.giro{animation:gira .9s linear infinite}@keyframes gira{to{transform:rotate(360deg)}}
@keyframes serra{0%{transform:translate(${vx}px,-24px);animation-timing-function:${SUAVE}}6%{transform:translate(${vx}px,${y - 6}px);animation-timing-function:${SENO}}24%{transform:translate(${vx}px,${y + h + 4}px);animation-timing-function:${SENO}}32%{transform:translate(${vx}px,${hy}px);animation-timing-function:${SENO}}50%{transform:translate(${x + w + 6}px,${hy}px);animation-timing-function:${SUAVE}}58%,100%{transform:translate(446px,${hy}px)}}
.k1,.k2{opacity:0}.k1{transform-origin:${vx}px ${y}px;animation:k1 11s infinite}.k2{transform-origin:${vx}px ${hy}px;animation:k2 11s infinite}
@keyframes k1{0%,6%{opacity:1;transform:scaleY(0);animation-timing-function:${SENO}}24%,52%{transform:scaleY(1);opacity:1}56%,100%{opacity:0;transform:scaleY(1)}}
@keyframes k2{0%,32%{opacity:1;transform:scaleX(0);animation-timing-function:${SENO}}50%,52%{transform:scaleX(1);opacity:1}56%,100%{opacity:0;transform:scaleX(1)}}
${partes.map((p, i) => `.p${i}{transform:translate(${p[4]}px,${p[5]}px);animation:p${i} 11s ${SUAVE} infinite}@keyframes p${i}{0%,52%{transform:none}62%,88%{transform:translate(${p[4]}px,${p[5]}px)}98%,100%{transform:none}}`).join('')}
.cotas{animation:cotas 11s infinite}@keyframes cotas{0%,60%{opacity:0}67%,86%{opacity:1}91%,100%{opacity:0}}`;
  const corpo = partes.map((p, i) => `<clipPath id="c${i}"><rect x="${p[0] - 0.5}" y="${p[1] - 0.5}" width="${p[2] + 1}" height="${p[3] + 1}"/></clipPath><g class="p${i}"><g clip-path="url(#c${i})">${veios}</g></g>`).join('')
    + `<path class="k1" d="M${vx} ${y}V${y + h}" stroke="${cor.azul}" stroke-width="3"/><path class="k2" d="M${vx} ${hy}H${x + w}" stroke="${cor.azul}" stroke-width="3"/>
<g class="cotas">${cota(x - 13, vx - 13, 182, '#fff')}${cota(vx + 13, x + w + 13, 182, '#fff')}</g>
<g class="serra"><g class="giro"><circle r="17" fill="${cor.verde}"/>${[0, 45, 90, 135].map((g) => `<path d="M0-18V-12M0 12V18" stroke="${cor.azul}" stroke-width="2.4" transform="rotate(${g})"/>`).join('')}<circle r="4.5" fill="${cor.preto}"/></g></g>`;
  return { css, corpo, fundo: cor.azul };
}

function conversa() {
  const passo = (n, a) => `.${n}{animation:${n} 9s ${SUAVE} infinite}@keyframes ${n}{0%,${a}%{opacity:0;transform:translateY(12px)}${a + 6}%,92%{opacity:1;transform:none}97%,100%{opacity:0;transform:none}}`;
  const css = `${passo('a', 3)}${passo('b', 34)}${passo('c', 54)}
.pt{opacity:0;animation:pt 9s infinite}@keyframes pt{0%,15%{opacity:0}18%,32%{opacity:1}34%,100%{opacity:0}}
.d{animation:d .5s ${SENO} infinite alternate}@keyframes d{to{transform:translateY(-5px)}}
.v{transform-origin:334px 125px;animation:v 9s ${SUAVE} infinite}@keyframes v{0%,64%{transform:scale(0)}71%,92%{transform:none}97%,100%{transform:scale(0)}}`;
  const balao = (cls, x, y, s, fundo, tinta) => `<g class="${cls}"><rect x="${x}" y="${y}" width="${largura(s, 16, 600) + 26}" height="36" fill="${fundo}"/>${texto(s, x + 13, y + 23.5, 16, { peso: 600, fill: tinta })}</g>`;
  let agenda = `<rect x="262" y="35" width="126" height="130" fill="${cor.preto}"/>`;
  for (let l = 0; l < 4; l++) for (let c = 0; c < 4; c++) {
    const ocupado = [1, 4, 6, 11, 12].includes(l * 4 + c);
    agenda += `<rect x="${270 + c * 28.5}" y="${43 + l * 29.5}" width="25" height="26" fill="${ocupado ? cor.azul : '#1a2436'}"/>`;
  }
  return { css, fundo: cor.verde, corpo: `${agenda}<g class="v"><rect x="${270 + 57}" y="${43 + 59}" width="25" height="26" fill="${cor.verde}"/><path d="M333 115l5 5l9-10" fill="none" stroke="${cor.preto}" stroke-width="3"/></g>
${balao('a', 28, 35, 'Tem horário sexta?', cor.preto, cor.gelo)}
<g class="pt"><rect x="28" y="82" width="62" height="36" fill="${cor.gelo}"/>${[0, 1, 2].map((i) => `<circle class="d" style="animation-delay:${i * 0.16}s" cx="${46 + i * 13}" cy="102" r="4" fill="${cor.azul}"/>`).join('')}</g>
${balao('b', 28, 82, 'Sexta, às 15h. Pode ser?', cor.gelo, cor.preto)}${balao('c', 28, 129, 'Pode!', cor.preto, cor.gelo)}` };
}

function pedido() {
  // A mesma fila anda dos dois lados da linha verde: à esquerda é pedra, à direita já virou linha de arquivo.
  const filas = [[34, 9, ['soleira', 'peitoril']], [82, 12, ['borda', 'soleira']], [130, 10.5, ['piso', 'peitoril']]];
  const P = 208;
  let css = '', esq = '', dir = '';
  filas.forEach(([y, T, nomes], i) => {
    css += `.l${i}{animation:l${i} ${T}s linear infinite}@keyframes l${i}{to{transform:translateX(${P * 2}px)}}`;
    let a = '', b = '';
    for (let n = -2; n < 2; n++) {
      const x = n * P + 18 + i * 22, nome = nomes[((n % 2) + 2) % 2], w = 120 + (nome === 'soleira' ? 36 : 0);
      a += `<rect x="${x}" y="${y}" width="${w}" height="36" fill="${cor.gelo}"/><path d="M${x + 14} ${y + 36}l34-36M${x + 66} ${y + 36}l20-36" stroke="#a9bfee" stroke-width="3"/>`;
      b += texto(`${nome};${w};15`, x, y + 25, 20, { peso: 600 });
    }
    esq += `<g class="l${i}">${a}</g>`;
    dir += `<g class="l${i}">${b}</g>`;
  });
  css += `.sc{animation:sc 2.4s ${SENO} infinite alternate}@keyframes sc{from{transform:translateY(-62px)}to{transform:translateY(62px)}}`;
  return { css, fundo: cor.marinho, corpo: `<clipPath id="e"><rect width="208" height="200"/></clipPath><clipPath id="d"><rect x="208" width="208" height="200"/></clipPath><g clip-path="url(#e)">${esq}</g><rect x="208" width="208" height="200" fill="${cor.preto}"/><g clip-path="url(#d)">${dir}</g><rect x="206" width="4" height="200" fill="${cor.verde}"/><rect class="sc" x="200" y="86" width="16" height="28" fill="${cor.verde}"/>` };
}

function doces() {
  const itens = [[70, 62, '#070b11', cor.gelo], [150, 62, cor.gelo, cor.azul], [70, 140, cor.verde, cor.preto], [150, 140, cor.gelo, cor.preto]];
  const nomes = ['2 brigadeiros', '1 beijinho', '3 cajuzinhos', '2 bombons'];
  let css = '', bolas = '', linhas = '';
  itens.forEach(([x, y, f, g], i) => {
    const a = 6 + i * 15;
    css += `.g${i}{transform-origin:${x}px ${y}px;animation:g${i} 10s ${SUAVE} infinite}@keyframes g${i}{0%,${a}%{transform:none}${a + 6}%{transform:scale(1.2) rotate(50deg)}${a + 14}%,100%{transform:rotate(90deg)}}
.i${i}{animation:i${i} 10s ${SUAVE} infinite}@keyframes i${i}{0%,${a + 2}%{opacity:0;transform:translateX(-26px)}${a + 11}%,92%{opacity:1;transform:none}97%,100%{opacity:0;transform:none}}`;
    let granulado = '';
    for (let k = 0; k < 9; k++) { const r = k < 3 ? 6 : 16, t = k < 3 ? k * 120 : k * 60 + 20; granulado += `<path d="M-3 0H3" stroke="${g}" stroke-width="2.6" transform="rotate(${t}) translate(${r}) rotate(${k * 47})"/>`; }
    let forminha = ''; // forminha de papel: borda ondulada
    for (let k = 0; k < 14; k++) { const t = k * Math.PI / 7; forminha += `<circle cx="${(28 * Math.cos(t)).toFixed(1)}" cy="${(28 * Math.sin(t)).toFixed(1)}" r="7"/>`; }
    forminha = `<g fill="${cor.marinho}"><circle r="29"/>${forminha}</g>`;
    bolas += `<g class="g${i}"><g transform="translate(${x} ${y})">${forminha}<circle r="24" fill="${f}"/>${granulado}</g></g>`;
    linhas += `<g class="i${i}">${texto(nomes[i], 250, 66 + i * 27, 18, { peso: 600, fill: cor.preto })}</g>`;
  });
  return { css, fundo: cor.azul, corpo: `${bolas}<path d="M226 32H388V168H250L226 186Z" fill="${cor.verde}"/>${linhas}` };
}

function mesa() {
  const cores = [cor.gelo, cor.azul, cor.verde, cor.gelo, cor.azul];
  const css = `.m{transform-origin:208px 100px;animation:m 40s linear infinite}@keyframes m{to{transform:rotate(360deg)}}
.dd{transform-origin:208px 100px;animation:dd 7s ${SUAVE} infinite}@keyframes dd{0%,12%{transform:none}22%{transform:rotate(300deg) scale(1.28)}36%,100%{transform:rotate(720deg)}}
.n1{opacity:0;animation:n1 14s step-end infinite}@keyframes n1{0%{opacity:0}11%{opacity:1}61%{opacity:0}}.n2{animation:n2 14s step-end infinite}@keyframes n2{0%{opacity:1}11%{opacity:0}61%{opacity:1}}`;
  let cadeiras = '';
  cores.forEach((c, i) => { cadeiras += `<g transform="rotate(${i * 72} 208 100)"><circle cx="208" cy="16" r="13" fill="${c}"/><rect x="196" y="35" width="24" height="7" fill="${c}"/></g>`; });
  const hex = (r) => [0, 1, 2, 3, 4, 5].map((i) => [208 + r * Math.sin(i * Math.PI / 3), 100 - r * Math.cos(i * Math.PI / 3)]);
  const h = hex(37), p = (a) => a.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L');
  const tri = [[208, 78], [228, 112], [188, 112]];
  const dado = `<path d="M${p(h)}Z" fill="${cor.verde}"/><path d="M${p(tri)}ZM${p([h[0], tri[0]])}M${p([h[1], tri[0]])}M${p([h[5], tri[0]])}M${p([h[1], tri[1]])}M${p([h[2], tri[1]])}M${p([h[3], tri[1]])}M${p([h[3], tri[2]])}M${p([h[4], tri[2]])}M${p([h[5], tri[2]])}" fill="none" stroke="${cor.preto}" stroke-width="2" stroke-linejoin="round"/>`;
  const num = (c, s) => `<g class="${c}">${texto(s, 208, 108, 17, { peso: 800, fill: cor.preto, ancora: 'middle' })}</g>`;
  return { css, fundo: cor.painel, corpo: `<circle cx="208" cy="100" r="60" fill="${cor.marinho}"/><circle cx="208" cy="100" r="51" fill="none" stroke="#fff" stroke-opacity=".45" stroke-dasharray="12 5 2 5"/><g class="m">${cadeiras}</g><g class="dd">${dado}${num('n1', '20')}${num('n2', '7')}</g>` };
}

function erp() {
  // Três caixas saem do estoque, uma por vez, e cada uma faz subir a barra de hoje nos pedidos.
  const saem = { 2: 8, 5: 24, 4: 40 }, T = 10; // caixa: % do ciclo em que ela sai
  const X = (i) => 45 + (i % 3) * 48, Y = (i) => 70 + Math.floor(i / 3) * 46, hoje = 233 + 6 * 21;
  let css = `.bh{transform-origin:0 156px;animation:bh ${T}s ${SUAVE} infinite}@keyframes bh{0%,16%{transform:scaleY(.15)}20%,32%{transform:scaleY(.42)}36%,48%{transform:scaleY(.7)}52%,90%{transform:none}98%,100%{transform:scaleY(.15)}}`;
  let paradas = '', andam = '', barras = '';
  for (let i = 0; i < 6; i++) {
    const caixa = `<rect x="${X(i)}" y="${Y(i)}" width="40" height="40" fill="${cor.gelo}"/><path d="M${X(i) + 20} ${Y(i)}v15M${X(i) + 8} ${Y(i) + 31}h11" stroke="${cor.azul}" stroke-width="4"/>`;
    const a = saem[i];
    if (a === undefined) { paradas += caixa; continue; }
    css += `.cx${i}{transform-origin:${X(i) + 20}px ${Y(i) + 20}px;animation:cx${i} ${T}s ${SUAVE} infinite}@keyframes cx${i}{0%,${a}%{opacity:1;transform:none}${a + 8}%{opacity:1;transform:translate(${hoje + 7 - X(i) - 20}px,${100 - Y(i) - 20}px) scale(.35)}${a + 10}%,88%{opacity:0;transform:translate(${hoje + 7 - X(i) - 20}px,${130 - Y(i) - 20}px) scale(.35)}88.1%{opacity:0;transform:scale(0)}96%,100%{opacity:1;transform:none}}`;
    andam += `<g class="cx${i}">${caixa}</g>`;
  }
  [38, 52, 30, 60, 46, 68].forEach((h, i) => { barras += `<rect x="${233 + i * 21}" y="${156 - h}" width="14" height="${h}" fill="${cor.azul}"/>`; });
  const quadro = (x, s) => `<rect x="${x}" y="30" width="170" height="140" fill="${cor.preto}"/>${texto(s, x + 17, 55, 16, { peso: 600 })}`;
  return { css, fundo: cor.verde, corpo: `${quadro(28, 'Estoque')}${quadro(218, 'Pedidos')}${barras}<rect class="bh" x="${hoje}" y="72" width="14" height="84" fill="${cor.verde}"/>${paradas}${andam}` };
}

/* ---------- Cartões ---------- */

const projetos = [
  { arq: 'cortapedra', arte: corte, largo: true, titulo: 'CortaPedra', stack: 'React, TypeScript, FastAPI, PostgreSQL', acao: 'Em beta',
    desc: 'Marketplace que liga marmorarias com capacidade de produção a marmoristas que precisam de peças sob medida. Pedido montado peça a peça, orçamento na hora.',
    mais: 'É o meu TCC, em dupla. Mais de 1.000 testes automatizados.' },
  { arq: 'brainiac', arte: conversa, titulo: 'BrainIAc Chat', stack: 'Python, Flask, Gemini', acao: 'Ver código', link: true,
    desc: 'Secretária virtual com IA que marca, remarca e cancela horários na agenda real. Venceu a competição de IA da UNOESC Videira. Feito em grupo de 5.' },
  { arq: 'ibr', arte: pedido, titulo: 'IBR Recortados', stack: 'Next.js, TypeScript, PostgreSQL', acao: 'Em construção',
    desc: 'Pedidos de recortados de pedra entre empresas. Cada pedido conferido vira o arquivo que o ERP da fábrica importa, sem ninguém digitar de novo.' },
  { arq: 'docemania', arte: doces, titulo: 'Doce Mania', stack: 'HTML, CSS, JavaScript', acao: 'Abrir site', link: true,
    desc: 'Cardápio online de uma confeitaria. O pedido chega pronto no WhatsApp, e a dona troca preços e fotos sozinha por um painel.' },
  { arq: 'taverna', arte: mesa, titulo: 'Taverna Redonda', stack: 'NestJS, Next.js, Prisma', acao: 'Abrir site', link: true,
    desc: 'Mesas de RPG online: crie personagens, entre em uma mesa pelo código, role os dados e lute. Projeto de Programação IV, feito em trio.' },
  { arq: 'mystogan', arte: erp, largo: true, titulo: 'Mystogan ERP', stack: 'Python, FastAPI, React', acao: 'Ver código', link: true,
    desc: 'ERP web que junta pedidos, estoque, logística, financeiro e RH. Cada pedido confere o estoque e atualiza o saldo sozinho.',
    mais: 'Projeto final de Programação III, feito em grupo de 4.' },
];

const acao = (p, x, y) => {
  if (!p.link) return texto(p.acao, x, y, 16, { peso: 600, fill: cor.verde, ancora: 'end' });
  const w = largura(p.acao, 16, 600);
  return `<rect x="${x - w - 48}" y="${y - 23}" width="${w + 48}" height="34" fill="${cor.verde}"/>${texto(p.acao, x - 36, y, 16, { peso: 600, fill: cor.preto, ancora: 'end' })}<g class="s">${seta(x - 28, y - 5.5, cor.preto, 5)}</g>`;
};
const cssSeta = `.s{animation:s 1.8s ${SENO} infinite alternate}@keyframes s{to{transform:translateX(4px)}}`;

const FOLGA = 11; // 2 x 11 na horizontal = o mesmo espaço que o GitHub deixa entre as linhas de cartões
for (const [i, p] of projetos.entries()) {
  const alt = `${p.titulo}. ${p.desc} ${p.mais ?? ''} ${p.stack}. ${p.acao}.`.replace(/\s+/g, ' ');
  const a = p.arte(), desc = [p.desc, p.mais].filter(Boolean).join(' ');
  const H = p.largo ? 486 : 430;
  const cartao = `<rect width="416" height="200" fill="${a.fundo}"/>${malha(0, 0, 416, 200, 26, a.fundo === cor.painel ? 0.06 : 0.13)}${a.corpo}
${texto(p.titulo, 24, 245, 33, { peso: 700 })}${paragrafo(desc, 24, 277, 370, 18, 25.5, { fill: cor.nevoa })}
<path d="M0 ${H - 52}H416" stroke="${cor.linha}"/>${texto(p.stack, 24, H - 20, 15.5, { peso: 600 })}${acao(p, 396, H - 20)}`;
  const primeiro = !p.largo && i % 2 === 1; // da dupla: fica à esquerda no computador e em cima no celular
  salvar(`${p.arq}-celular`, 416, H, alt, a.css + cssSeta, cartao, { baixo: primeiro ? 20 : 0 });
  if (!p.largo) salvar(p.arq, 416, H, alt, a.css + cssSeta, cartao, primeiro ? { dir: FOLGA } : { esq: FOLGA });
  if (p.largo) {
    const b = p.arte();
    salvar(p.arq, 846, 340, alt, b.css + cssSeta, `<rect width="430" height="340" fill="${b.fundo}"/>${malha(0, 0, 430, 340)}<g transform="translate(-10 64) scale(1.06)">${b.corpo}</g><rect x="430" width="416" height="340" fill="${cor.preto}"/>
${texto(p.titulo, 462, 68, 46, { peso: 700 })}${paragrafo(p.desc, 462, 106, 356, 18.5, 26, { fill: cor.nevoa })}${paragrafo(p.mais, 462, 232, 356, 18.5, 26, { peso: 600 })}
<path d="M430 288H846" stroke="${cor.linha}"/>${texto(p.stack, 462, 320, 15.5, { peso: 600 })}${acao(p, 822, 320)}`);
  }
}

/* ---------- Tecnologias: mosaico que gira ---------- */

const stack = [['typescript', 'TypeScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['python', 'Python'], ['fastapi', 'FastAPI'], ['postgresql', 'PostgreSQL'], ['docker', 'Docker'], ['git', 'Git'], ['html5', 'HTML'], ['css', 'CSS']];
function mosaico(arq, cols, L) {
  const linhas = stack.length / cols, T = 20; // cols precisa dividir o total, senão sobra buraco
  const css = `.t{transform-origin:${L / 2}px ${L / 2}px;animation:t ${T}s ${SUAVE} infinite}@keyframes t{0%,17%{transform:none}25%,42%{transform:rotate(90deg)}50%,67%{transform:rotate(180deg)}75%,92%{transform:rotate(270deg)}100%{transform:rotate(360deg)}}`;
  let corpo = '';
  stack.forEach(([ic, nome], i) => {
    const c = i % cols, l = Math.floor(i / cols), alt = (c + l) % 2;
    const formas = [
      `<path d="M0 0H${L}A${L} ${L} 0 0 1 0 ${L}Z" fill="${cor.azul}"/><path d="M${L} ${L}h-22a22 22 0 0 1 22-22Z" fill="${cor.verde}"/>`,
      `<path d="M0 0H${L / 2}A${L / 2} ${L / 2} 0 0 1 ${L / 2} ${L}H0Z" fill="${cor.marinho}"/><path d="M${L} 0v22a22 22 0 0 1-22-22Z" fill="${cor.verde}"/>`,
    ];
    corpo += `<svg x="${c * L}" y="${l * L}" width="${L}" height="${L}" viewBox="0 0 ${L} ${L}"><rect width="${L}" height="${L}" fill="${alt ? cor.painel : cor.preto}"/><g class="t" style="animation-delay:${((c + l) * 0.22 - T).toFixed(2)}s"><g transform="rotate(${(i * 90) % 360} ${L / 2} ${L / 2})">${formas[alt]}</g></g>${icone(ic, L / 2, L * 0.41, L * 0.31, '#fff')}${texto(nome, L / 2, L * 0.79, 18, { peso: 600, fill: '#fff', ancora: 'middle' })}</svg>`;
  });
  salvar(arq, cols * L, linhas * L, `Tecnologias: ${stack.map((s) => s[1]).join(', ')}.`, css, corpo);
}
mosaico('tecnologias', 5, 169);
mosaico('tecnologias-celular', 2, 207);

/* ---------- Trajetória em linhas de cota ---------- */

const etapas = [ // início e fim em anos; null = até hoje
  ['Técnico em Mecânica, SENAI', 2022, 2024], ['Curso de Programador de Sistemas, SENAI', 2023, 2024],
  ['Desenvolvedor, Santa Tereza Mármores e Granitos', 2023, null], ['Ciência da Computação, UNOESC', 2024, null],
  ['Professor de Tecnologia, SENAI', 2024, 2027], ['Presidente da Atlética de Computação, UNOESC', 2025, 2027],
];
function trajetoria(arq, W, m, tam) {
  const passo = 55, topo = 62, H = topo + etapas.length * passo + 14, T = 14;
  const X = (ano) => m + ((ano - 2022) / 5) * (W - 2 * m), pct = (ano) => 4 + ((ano - 2022) / 5) * 58;
  let css = `.cur{transform:translateX(${X(2027)}px);animation:cur ${T}s linear infinite}@keyframes cur{0%,4%{transform:translateX(${X(2022)}px)}62%,100%{transform:translateX(${X(2027)}px)}}.hoje{animation:hoje 1.4s ${SENO} infinite alternate}@keyframes hoje{to{transform:translateX(5px)}}`;
  let corpo = `<rect width="${W}" height="38" fill="${cor.azul}"/>`;
  for (let a = 2022; a <= 2027; a++) {
    corpo += `<path d="M${X(a)} 38V${H}" stroke="${cor.linha}" stroke-dasharray="2 5"/>`;
    if (a < 2027) corpo += texto(String(a), (X(a) + X(a + 1)) / 2, 26, 18, { peso: 700, ancora: 'middle' });
  }
  etapas.forEach(([nome, ini, fim], i) => {
    const y = topo + i * passo + 34, x1 = X(ini), x2 = X(fim ?? 2027), cheio = fim ? cor.azul : cor.verde;
    css += `.e${i}{transform-origin:${x1}px 0;animation:e${i} ${T}s linear infinite}@keyframes e${i}{0%,${pct(ini)}%{transform:scaleX(0);opacity:1}${pct(fim ?? 2027)}%,93%{transform:none;opacity:1}98%{transform:none;opacity:0}100%{transform:scaleX(0);opacity:0}}`;
    const lx = Math.max(m, Math.min(x1, W - m - 7 - largura(nome, tam, 600)));
    corpo += cota(x1, x2, y, cor.nevoa) + `<rect class="e${i}" x="${x1}" y="${y - 3}" width="${x2 - x1}" height="6" fill="${cheio}"/>`
      + `<rect x="${lx - 3}" y="${y - 28}" width="${largura(nome, tam, 600) + 6}" height="20" fill="${cor.preto}"/>` + texto(nome, lx, y - 12, tam, { peso: 600 });
    if (!fim) corpo += `<path class="hoje" d="M${x2 - 1} ${y - 8}l10 8l-10 8Z" fill="${cor.verde}"/>`;
  });
  corpo += `<g class="cur"><path d="M0 38V${H}" stroke="${cor.gelo}" stroke-width="1.6"/><path d="M-7 31H7L0 41Z" fill="${cor.gelo}"/></g>`;
  salvar(arq, W, H, `Trajetória. ${etapas.map(([n, a, b]) => `${n}: ${a}${b ? (b - 1 > a ? ` a ${b - 1}` : '') : ' até hoje'}`).join('. ')}.`, css, corpo);
}
trajetoria('trajetoria', 846, 34, 18);
trajetoria('trajetoria-celular', 416, 22, 16.5);
