// keep the dot grid continuous: shift each .grid_on surface's dots onto the page grid (24px, offset -1px like body)
const surfaces = document.querySelectorAll('.grid_on');
const align = () => {
  surfaces.forEach((el) => {
    const r = el.getBoundingClientRect();
    const x = -((r.left + window.scrollX) % 24) - 1;
    const y = -((r.top + window.scrollY) % 24) - 1;
    el.style.backgroundPosition = `${x}px ${y}px`;
  });
};
align();
window.addEventListener('resize', align);
window.addEventListener('load', align);
