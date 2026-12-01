// Navigation entre les journées du programme V0.
(() => {
  const tabs = [...document.querySelectorAll('.day-tab')];
  const panels = [...document.querySelectorAll('.day-panel')];
  const activate = (day, moveFocus = false) => {
    tabs.forEach(tab => {
      const active = tab.dataset.day === day;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });
    panels.forEach(panel => {
      const active = panel.dataset.panel === day;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab.dataset.day));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      activate(tabs[next].dataset.day, true);
    });
  });
  if (tabs.length) activate(tabs[0].dataset.day);
})();
