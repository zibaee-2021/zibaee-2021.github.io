import { createRepositoryPanel } from './repository-tasks.js?v=atlas1';

const projects = {
  'salsa-app': 'SALSA', 'ada-app': 'ADA', 'lagtime-app': 'LTE',
  'amyloid-experiments': 'amyloid-experiments', 'helical-experiments': 'helical-experiments',
  'salsa-manuscript': 'salsa-webapp', 'ada-manuscript': 'ada',
  'lagtime-manuscript': 'lagtime-calculator',
  'amyloid-manuscript': 'amyloid-beta-sheet-contiguity',
  'helical-manuscript': 'salsa-helical-amphipathicity',
  'ideas': 'ideas',
};
for (const figure of document.querySelectorAll('.gallery figure')) {
  const project = projects[figure.id];
  if (!project) continue;
  figure.querySelector('.panel-caption').prepend(createRepositoryPanel(figure, project));
}

function closeTaskPanelsOutside(target) {
  for (const panel of document.querySelectorAll('.todo-panel[open]')) {
    if (!panel.contains(target)) panel.open = false;
  }
}
// Capture also handles outside controls that stop click propagation.
document.addEventListener('click', event => closeTaskPanelsOutside(event.target), true);
// Clicks inside embedded apps do not bubble to this document. When focus
// enters an iframe, dismiss the gallery panels without blocking the app.
window.addEventListener('blur', () => {
  setTimeout(() => {
    if (document.activeElement instanceof HTMLIFrameElement) {
      closeTaskPanelsOutside(document.activeElement);
    }
  }, 0);
});
