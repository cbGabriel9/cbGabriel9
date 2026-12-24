// Peças comuns: cores, texto em traçado, ícones e moldura dos SVGs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import opentype from 'opentype.js';

export const cor = {
  preto: '#070b11', painel: '#0c121c', linha: '#22304a',
  azul: '#1b4fe0', marinho: '#12328f', gelo: '#e9f0ff', nevoa: '#a3b4d4', verde: '#35d98b',
};

const aqui = (p) => new URL(p, import.meta.url);
const fonte = (familia, peso) => {
  const b = readFileSync(aqui(`node_modules/@fontsource/${familia}/files/${familia}-latin-${peso}-normal.woff`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const fontes = {
  800: fonte('barlow-semi-condensed', 800), 700: fonte('barlow-semi-condensed', 700),
  600: fonte('barlow', 600), 500: fonte('barlow', 500),
};

export const largura = (s, tam, peso = 500) => fontes[peso].getAdvanceWidth(s, tam);

// O GitHub não carrega fonte externa dentro de imagem, então cada texto vira um <path>.
export function texto(s, x, y, tam, { peso = 500, fill = cor.gelo, ancora = 'start', extra = '' } = {}) {
  const f = fontes[peso];
  for (const c of s) if (c !== ' ' && f.charToGlyphIndex(c) === 0) throw new Error(`Fonte sem o caractere "${c}" em "${s}"`);
  const w = largura(s, tam, peso);
  const x0 = ancora === 'end' ? x - w : ancora === 'middle' ? x - w / 2 : x;
  return `<path fill="${fill}" ${extra} d="${f.getPath(s, x0, y, tam).toPathData(1)}"/>`;
}

export function quebrar(s, max, tam, peso = 500) {
  const linhas = [];
  let atual = '';
  for (const p of s.split(' ')) {
    const t = atual ? `${atual} ${p}` : p;
    if (largura(t, tam, peso) > max && atual) { linhas.push(atual); atual = p; } else atual = t;
  }
  return [...linhas, atual];
}

export const paragrafo = (s, x, y, max, tam, entre, op = {}) =>
  quebrar(s, max, tam, op.peso).map((l, i) => texto(l, x, y + i * entre, tam, op)).join('');

export const icone = (nome, cx, cy, tam, fill = cor.gelo) => {
  const d = readFileSync(aqui(`node_modules/simple-icons/icons/${nome}.svg`), 'utf8').match(/ d="([^"]+)"/)[1];
  return `<path fill="${fill}" transform="translate(${cx - tam / 2} ${cy - tam / 2}) scale(${tam / 24})" d="${d}"/>`;
};

let nMalha = 0;
export function malha(x, y, w, h, passo = 26, op = 0.13) {
  const id = `m${nMalha++}`;
  return `<pattern id="${id}" x="${x}" y="${y}" width="${passo}" height="${passo}" patternUnits="userSpaceOnUse"><path d="M${passo} 0H0V${passo}" fill="none" stroke="#fff" stroke-opacity="${op}"/></pattern><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`;
}

export const seta = (x, y, stroke, t = 5) =>
  `<path d="M${x} ${y}h${t * 2.4}m${-t} ${-t}l${t} ${t}l${-t} ${t}" fill="none" stroke="${stroke}" stroke-width="2"/>`;

// Linha de cota (medida de desenho técnico) na horizontal.
export const cota = (x1, x2, y, stroke, w = 1.4) =>
  `<path d="M${x1} ${y - 6}v12M${x2} ${y - 6}v12M${x1} ${y}H${x2}M${x1 + 7} ${y - 3.5}L${x1} ${y}l7 3.5M${x2 - 7} ${y - 3.5}L${x2} ${y}l-7 3.5" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;

mkdirSync(aqui('../assets'), { recursive: true });
// Último argumento: margem transparente em volta do cartão, para o espaço entre eles não depender do GitHub.
export function salvar(nome, W, H, alt, css, corpo, { esq = 0, dir = 0, baixo = 0 } = {}) {
  const w = W + esq + dir, h = H + baixo;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${-esq} 0 ${w} ${h}" role="img" aria-label="${alt}"><style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style><clipPath id="q"><rect width="${W}" height="${H}" rx="6"/></clipPath><g clip-path="url(#q)"><rect width="${W}" height="${H}" fill="${cor.preto}"/>${corpo}</g></svg>`;
  if (/NaN|undefined/.test(svg)) throw new Error(`Valor inválido em ${nome}`);
  writeFileSync(aqui(`../assets/${nome}.svg`), svg);
  console.log(nome, w, h, `${(svg.length / 1024).toFixed(0)} KB`);
}
