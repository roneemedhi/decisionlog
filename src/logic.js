export function weightedScore(scores, weights) {
  let total = 0, wsum = 0;
  scores.forEach((s, i) => { const w = Number(weights[i]) || 0; total += (Number(s) || 0) * w; wsum += w; });
  return wsum ? Math.round((total / wsum) * 100) / 100 : 0;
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
export function buildMarkdown(d) {
  const weights = d.criteria.map(c => Number(c.weight) || 1);
  const ranked = rankOptions(d.options.filter(o => String(o.name || '').trim()), weights);
  const lines = [`# Decision: ${d.title.trim()}`, ''];
  if (d.context) lines.push('## Context', d.context.trim(), '');
  lines.push('## Criteria', ...d.criteria.map(c => `- ${c.name} (weight ${c.weight})`), '');
  lines.push('## Options, ranked by weighted score');
  ranked.forEach((o, i) => lines.push(`${i + 1}. **${o.name}**, score ${o.score}/5${o.notes ? `, ${o.notes}` : ''}`));
  lines.push('', '## Decision', d.decision ? d.decision.trim() : `Go with ${ranked[0]?.name || 'the top option'}, subject to the risks below.`, '');
  if (d.risks) lines.push('## Risks and trade-offs', d.risks.trim(), '');
  if (d.revisit) lines.push(`## Revisit on`, d.revisit, '');
  lines.push('---', 'Made with DecisionLog, free and private in your browser.');
  return lines.join('\n');
}
