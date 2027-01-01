import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#191c2e", "#f4f5fb"],
  ["#191c2e", "#ffffff"],
  ["#4c5069", "#f4f5fb"],
  ["#4c5069", "#ffffff"],
  ["#ffffff", "#3f51b5"],
  ["#b3261e", "#ffffff"],
  ["#eceefc", "#12141f"],
  ["#eceefc", "#1b1e2e"],
  ["#a6a9c4", "#12141f"],
  ["#a6a9c4", "#1b1e2e"],
  ["#12141f", "#8b9cf5"],
  ["#f2b8b5", "#1b1e2e"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("decisionlog theme contrast tests passed");
