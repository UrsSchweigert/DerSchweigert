// Draws one compendium entry into a container. Text goes in with textContent and createElement only,
// so nothing an entry says can become markup; the one exception is a figure's SVG, which figures.js
// builds from numbers. Maths is set by KaTeX when it is loaded; without it the TeX source shows as code,
// which is ugly but still readable.
import { figureSvg } from './figures.js';

const INLINE = /\$([^$]+)\$|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

function el(doc, tag, className, text) {
  const node = doc.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Sets `tex` into `target` with KaTeX, or as plain code when KaTeX is absent or rejects it. */
export function setMath(doc, target, tex, katex, displayMode) {
  if (katex) {
    try {
      // trust: false keeps \href, \url and friends off; the source is ours, but the switch costs nothing.
      katex.render(tex, target, { displayMode, throwOnError: true, trust: false, output: 'htmlAndMathml' });
      return;
    } catch { /* fall through to the source */ }
  }
  target.textContent = tex;
  target.classList.add('math-source');
}

/** Appends text with `$math$`, `**bold**` and `*italic*` to `parent`. */
export function richText(doc, parent, text, katex) {
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > last) parent.append(text.slice(last, m.index));
    if (m[1] !== undefined) setMath(doc, parent.appendChild(el(doc, 'span', 'math-inline')), m[1], katex, false);
    else if (m[2] !== undefined) parent.append(el(doc, 'strong', '', m[2]));
    else parent.append(el(doc, 'em', '', m[3]));
    last = m.index + m[0].length;
  }
  if (last < text.length) parent.append(text.slice(last));
  return parent;
}

const withText = (doc, tag, className, text, katex) => richText(doc, el(doc, tag, className), text, katex);

/**
 * @param {Document} doc
 * @param {HTMLElement} into  cleared and refilled
 * @param {readonly object[]} blocks
 * @param {{katex?: object|null, labels: {tryIt: string, solution: string}}} options
 */
export function renderBlocks(doc, into, blocks, { katex = null, labels }) {
  into.replaceChildren();
  for (const b of blocks) {
    switch (b.t) {
      case 'lead': into.append(withText(doc, 'p', 'c-lead', b.text, katex)); break;
      case 'note': into.append(withText(doc, 'p', 'c-note', b.text, katex)); break;
      case 'h': into.append(withText(doc, 'h3', 'c-h', b.text, katex)); break;
      case 'p': into.append(withText(doc, 'p', 'c-p', b.text, katex)); break;
      case 'math': {
        const block = el(doc, 'div', 'c-math');
        setMath(doc, block, b.tex, katex, true);
        into.append(block);
        break;
      }
      case 'list': case 'steps': case 'pitfalls': {
        const list = el(doc, b.t === 'steps' ? 'ol' : 'ul', `c-${b.t === 'list' ? 'bullets' : b.t}`);
        for (const item of b.items) list.append(withText(doc, 'li', '', item, katex));
        into.append(list);
        break;
      }
      case 'fig': {
        const markup = figureSvg(b.id, b.args);
        if (!markup) break;                         // an unknown figure is left out, not shown broken
        const fig = el(doc, 'figure', 'c-fig');
        fig.innerHTML = markup;                     // numbers-only markup from figures.js
        if (b.caption) fig.append(withText(doc, 'figcaption', '', b.caption, katex));
        into.append(fig);
        break;
      }
      case 'table': {
        const wrap = el(doc, 'div', 'c-table-wrap');
        const table = el(doc, 'table', 'c-table');
        if (b.caption) table.append(withText(doc, 'caption', '', b.caption, katex));
        const head = el(doc, 'thead');
        const headRow = el(doc, 'tr');
        for (const cell of b.head) headRow.append(withText(doc, 'th', '', cell, katex));
        head.append(headRow);
        const bodyEl = el(doc, 'tbody');
        for (const row of b.rows) {
          const tr = el(doc, 'tr');
          for (const cell of row) tr.append(withText(doc, 'td', '', cell, katex));
          bodyEl.append(tr);
        }
        table.append(head, bodyEl);
        wrap.append(table);
        into.append(wrap);
        break;
      }
      case 'try': {
        const box = el(doc, 'div', 'c-try');
        box.append(el(doc, 'h3', 'c-h', labels.tryIt));
        const list = el(doc, 'ul', 'c-try-items');
        for (const item of b.items) list.append(withText(doc, 'li', '', item, katex));
        box.append(list);
        const details = el(doc, 'details', 'c-solution');
        details.append(el(doc, 'summary', '', labels.solution), withText(doc, 'p', '', b.solution, katex));
        box.append(details);
        into.append(box);
        break;
      }
      default: break;                               // an unknown block type is skipped
    }
  }
  return into;
}
