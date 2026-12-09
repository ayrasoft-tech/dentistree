(() => {
  const raw = String(window.DENTISTREE_CONFIG?.whatsapp || '').replace(/\D/g, '');
  const number = raw.length === 10 ? '91' + raw : raw;
  if (!number) return;
  document.querySelectorAll('[data-treatment]').forEach(link => {
    const message = 'hi, i would like to know more about the ' + link.dataset.treatment;
    link.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  });
})();
