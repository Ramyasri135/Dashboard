// main.js — small interactivity: toggle sidebar & nav highlight & basic search demo
document.addEventListener('DOMContentLoaded', () => {
  // Sidebar toggle buttons (may exist on multiple pages)
  document.querySelectorAll('#toggleSidebar').forEach(btn => {
    btn.addEventListener('click', () => {
      const sidebar = document.querySelector('.sidebar');
      if (!sidebar) return;
      sidebar.classList.toggle('open');
    });
  });

  // Nav highlight behavior
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Simple search demo (does not connect to backend)
  const search = document.getElementById('globalSearch');
  if (search) {
    search.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        alert('Search demo: "' + search.value + '". This is a frontend-only prototype.');
      }
    });
  }

  // Tiny UX: buttons with tiny confirmation
  document.querySelectorAll('.btn.tiny').forEach(b => {
    b.addEventListener('click', (ev) => {
      ev.preventDefault();
      const txt = b.textContent.trim();
      b.textContent = '...';
      setTimeout(() => b.textContent = txt, 600);
    });
  });
});
