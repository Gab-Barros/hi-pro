const region = document.querySelector('#region');
const city = document.querySelector('#city');
document.querySelectorAll('[data-region]').forEach(link => link.addEventListener('click', () => { region.value = link.dataset.region; }));
document.querySelector('#booking-form').addEventListener('submit', event => {
  event.preventDefault();
  const location = city.value;
  const month = location.startsWith('Joinville') ? 'novembro' : 'outubro';
  const interest = region.value || 'Ainda não sei qual região — gostaria de orientação';
  const message = `Olá! Conheci a agenda de HiPro da Serenité pelo site. Tenho interesse em ${location}, em ${month}. Região: ${interest}. Gostaria de confirmar a data, os horários disponíveis, os valores e as condições da reserva.`;
  window.location.assign('https://wa.me/554797493759?text=' + encodeURIComponent(message));
});
const dialog = document.querySelector('#photo-dialog');
const expanded = document.querySelector('#expanded-photo');
let previousFocus;
document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
  previousFocus = button;
  expanded.src = button.dataset.image;
  expanded.alt = button.querySelector('img').alt;
  document.querySelector('#photo-title').textContent = button.dataset.title;
  dialog.showModal(); document.body.classList.add('modal-open');
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); previousFocus?.focus(); });
function updateCityLabel() {
  const joinville = city.value.startsWith('Joinville');
  document.querySelector('.booking-location strong').textContent = joinville ? 'Joinville' : 'Balneário Camboriú';
  document.querySelector('.booking-location small').textContent = joinville ? 'Novembro · Consulte a próxima agenda' : 'Outubro · Atendimento com horário marcado';
}
city.addEventListener('change', updateCityLabel);
