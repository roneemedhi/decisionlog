// Numeric guard: every value is limited inside 0 to 1,000,000, with the
// tighter planner ranges (scores 1 to 5, weights 0 to 1,000) explained.
export const MAX_INPUT = 1000000;
export function clampNumber(value, min = 0, max = MAX_INPUT) {
  const n = Number(value);
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
}
export function sanitizeDecision(d) {
  const src = d && typeof d === 'object' ? d : {};
  const notes = [];
  const criteria = (Array.isArray(src.criteria) ? src.criteria : []).map(c => {
    const raw = Number(c && c.weight);
    const weight = Number.isFinite(raw) ? clampNumber(raw, 0, 1000) : 1;
    if (!Number.isFinite(raw) || raw !== weight)
      notes.push(`Weight for ${String((c && c.name) || 'a criterion').trim() || 'a criterion'} was limited to ${weight} (allowed 0 to 1,000 in this planner).`);
    return { name: String((c && c.name) || '').trim(), weight };
  });
  const options = (Array.isArray(src.options) ? src.options : []).map(o => {
    const scores = (Array.isArray(o && o.scores) ? o.scores : []).map(s => {
      const raw = Number(s);
      const used = Number.isFinite(raw) ? clampNumber(raw, 1, 5) : 1;
      if (!Number.isFinite(raw) || raw !== used)
        notes.push(`A score for ${String((o && o.name) || 'an option').trim() || 'an option'} was limited to ${used} (allowed 1 to 5 in this planner).`);
      return used;
    });
    return { ...o, name: String((o && o.name) || '').trim(), scores };
  });
  return { decision: { ...src, criteria, options }, notes };
}
export function weightedScore(scores, weights) {
  let total = 0, wsum = 0;
  (Array.isArray(scores) ? scores : []).forEach((s, i) => {
    const w = clampNumber(weights && weights[i], 0, 1000);
    total += clampNumber(s, 0, 5) * w; wsum += w;
  });
  const score = wsum ? Math.round((total / wsum) * 100) / 100 : 0;
  return Number.isFinite(score) ? clampNumber(score, 0, 5) : 0;
}
export function rankOptions(options, weights) {
  return options.map(o => ({ ...o, score: weightedScore(o.scores, weights) }))
    .sort((a, b) => b.score - a.score);
}
export function validateDecision(d) {
  if (!d || !String(d.title || '').trim()) return 'Give the decision a title.';
  if (!Array.isArray(d.options) || d.options.filter(o => String(o.name || '').trim()).length < 2)
    return 'Add at least two options.';
  if (!Array.isArray(d.criteria) || !d.criteria.filter(c => String(c.name || '').trim()).length)
    return 'Add at least one criterion.';
  return '';
}
export function buildMarkdown(input) {
  const { decision: d, notes } = sanitizeDecision(input);
  const weights = d.criteria.map(c => c.weight);
  const ranked = rankOptions(d.options.filter(o => String(o.name || '').trim()), weights);
  const lines = [`# Decision: ${d.title.trim()}`, ''];
  if (d.context) lines.push('## Context', d.context.trim(), '');
  lines.push('## Criteria', ...d.criteria.map(c => `- ${c.name} (weight ${c.weight})`), '');
  lines.push('## Options, ranked by weighted score');
  ranked.forEach((o, i) => lines.push(`${i + 1}. **${o.name}**, score ${o.score}/5${o.notes ? `, ${o.notes}` : ''}`));
  lines.push('', '## Decision', d.decision ? d.decision.trim() : `Go with ${ranked[0]?.name || 'the top option'}, subject to the risks below.`, '');
  if (d.risks) lines.push('## Risks and trade-offs', d.risks.trim(), '');
  if (d.revisit) lines.push(`## Revisit on`, d.revisit, '');
  if (notes.length) lines.push('## Limits applied', ...notes.map(n => `- ${n}`), '');
  lines.push('---', 'Made with DecisionLog, free and private in your browser.');
  return lines.join('\n');
}
