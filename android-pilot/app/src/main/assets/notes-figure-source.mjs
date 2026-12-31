// Reviewed transcript pairs. The original SVG is retained for provenance.
// Each successor is the independently authored structured illustration of
// the same concept. Never inject markup from a transcript into the document.
const pairedSourceLines = new Map([
 [7623, 7625], // Active force–length relation and its three regions
 [8127, 8129], // Hill contractile, parallel-elastic and series-elastic elements
 [8576, 8578], // Static elbow, muscle force and two external loads
 [9046, 9048]  // Hollow cortical shaft and linear bending stress
]);

export function isReplacedSvgSource(chapterId, block, next) {
 return chapterId === 'aml2070-notes-ch05' && block.kind === 'text' &&
  pairedSourceLines.get(block.sourceLine) === next?.sourceLine &&
  next?.kind === 'visual' && !!next.fig?.el?.length &&
  /^\s*<svg\b[\s\S]*<\/svg>\s*$/i.test(block.value);
}
