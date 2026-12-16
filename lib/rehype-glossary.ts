import { GLOSSARY } from './glossary-data';

type Node = {
  type: string;
  tagName?: string;
  name?: string;
  value?: string;
  children?: Node[];
  attributes?: unknown[];
  [k: string]: unknown;
};

const SKIP_TAGS = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'th', 'button', 'svg']);

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

type Rule = { id: string; re: RegExp };

const RULES: Rule[] = Object.entries(GLOSSARY)
  .filter(([, e]) => e.match.length > 0)
  .map(([id, e]) => {
    const phrases = [...e.match].sort((a, b) => b.length - a.length).map(esc).join('|');
    const flags = e.match.some((m) => m === 'ACES' || m === 'SSS' || m === 'IOR' || m === 'DoF' || m === 'ΔL' || m === 'EV' || m === 'IRE' || m === 'OKLCH' || m === 'CRI' || m === 'TLCI') ? 'u' : 'iu';
    return { id, re: new RegExp(`(?<![\\p{L}\\p{N}-])(?:${phrases})(?:s|es)?(?![\\p{L}\\p{N}-])`, flags) };
  });

/**
 * Wrap the first occurrence of each glossary term (per H2 section) in <GlossaryTerm>.
 * Skips headings, links, code, tables headers and the glossary page itself.
 */
export function rehypeGlossary() {
  return (tree: Node, file: { path?: string; history?: string[] }) => {
    const path = file.path ?? file.history?.[0] ?? '';
    if (/glossary/i.test(path) || /master-references/i.test(path)) return;
    let seen = new Set<string>();

    const makeTerm = (id: string, text: string): Node => ({
      type: 'mdxJsxTextElement',
      name: 'GlossaryTerm',
      attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
      children: [{ type: 'text', value: text }],
    });

    const splitText = (value: string): Node[] | null => {
      let best: { rule: Rule; index: number; text: string } | null = null;
      for (const rule of RULES) {
        if (seen.has(rule.id)) continue;
        const m = rule.re.exec(value);
        if (m && (!best || m.index < best.index)) best = { rule, index: m.index, text: m[0] };
      }
      if (!best) return null;
      seen.add(best.rule.id);
      const before = value.slice(0, best.index);
      const after = value.slice(best.index + best.text.length);
      const out: Node[] = [];
      if (before) out.push({ type: 'text', value: before });
      out.push(makeTerm(best.rule.id, best.text));
      if (after) out.push(...(splitText(after) ?? [{ type: 'text', value: after }]));
      return out;
    };

    const walk = (node: Node) => {
      if (!node.children) return;
      const next: Node[] = [];
      for (const child of node.children) {
        if (child.type === 'element' && child.tagName && /^h2$/.test(child.tagName)) {
          seen = new Set();
        }
        if (child.type === 'text' && typeof child.value === 'string') {
          const parts = splitText(child.value);
          if (parts) next.push(...parts);
          else next.push(child);
          continue;
        }
        const skip =
          (child.type === 'element' && child.tagName && SKIP_TAGS.has(child.tagName)) ||
          (child.type === 'mdxJsxFlowElement' && child.name !== 'Callout') ||
          child.type === 'mdxJsxTextElement' ||
          child.type === 'mdxFlowExpression' ||
          child.type === 'mdxTextExpression';
        if (!skip) walk(child);
        next.push(child);
      }
      node.children = next;
    };
    walk(tree);
  };
}
