// Photo modal: native <dialog> gives focus trapping, Esc to close and focus return for free
document.addEventListener('DOMContentLoaded', function () {
  const modal = document.querySelector('.photo_modal');
  if (!modal) return;
  // created here rather than in the markup, so no empty-src <img> ships
  const modalImage = new Image();
  modalImage.className = 'photo_modal_image';
  modal.insertBefore(modalImage, modal.querySelector('.photo_modal_info'));
  const modalDate = modal.querySelector('.photo_modal_date');
  const modalDescription = modal.querySelector('.photo_modal_description');

  document.querySelectorAll('.photos .card').forEach(function (card) {
    card.querySelector('.card_open').addEventListener('click', function () {
      const img = card.querySelector('.card_image');
      modalImage.src = img.dataset.full || img.src;
      modalImage.alt = img.alt;
      modalDate.textContent = card.querySelector('.card_date').textContent;
      modalDescription.textContent = card.querySelector('.card_text').textContent;
      modal.showModal();
    });
  });

  modal.querySelector('.photo_modal_close').addEventListener('click', function () {
    modal.close();
  });
  // a click on the backdrop lands on the dialog element itself
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.close();
  });
});
