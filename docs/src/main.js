import '@cipline/tokens/index.css';
import '@cipline/ui/index.css';
import './docs.css';

// Inicializar @cipline/core si está disponible
// (Se conecta a window.CP luego del build de core)
if (typeof window !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    // Theme switcher
    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
      themeSelect.addEventListener('change', (e) => {
        document.documentElement.setAttribute('data-theme', e.target.value);
      });
    }

    // Dark mode toggle
    const darkToggle = document.getElementById('dark-toggle');
    if (darkToggle) {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (isDark) document.documentElement.classList.add('dark');

      darkToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        darkToggle.setAttribute(
          'aria-label',
          document.documentElement.classList.contains('dark') ? 'Cambiar a Light' : 'Cambiar a Dark'
        );
      });
    }

    // Viewport switcher — constrains docs-content to simulate screen width
    const content = document.querySelector('.docs-content');
    document.querySelectorAll('[data-viewport]').forEach(btn => {
      btn.addEventListener('click', () => {
        const vw = btn.dataset.viewport;
        document.querySelectorAll('[data-viewport]').forEach(b => b.removeAttribute('data-active'));
        btn.setAttribute('data-active', '');
        if (!content) return;
        if (vw === 'mobile') content.style.maxWidth = '375px';
        else if (vw === 'tablet') content.style.maxWidth = '768px';
        else content.style.maxWidth = '';
      });
    });

    // Copy code buttons
    document.querySelectorAll('.docs-copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const code = btn.closest('.docs-example')?.querySelector('pre')?.textContent;
        if (code) {
          navigator.clipboard.writeText(code.trim()).then(() => {
            btn.textContent = '¡Copiado!';
            setTimeout(() => { btn.textContent = 'Copiar'; }, 2000);
          });
        }
      });
    });

    // Mobile sidebar drawer
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const sidebar = document.getElementById('docs-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    function openSidebar() {
      sidebar?.classList.add('open');
      backdrop?.classList.add('open');
      document.body.style.overflow = 'hidden';
      sidebarToggle?.setAttribute('aria-expanded', 'true');
    }
    function closeSidebar() {
      sidebar?.classList.remove('open');
      backdrop?.classList.remove('open');
      document.body.style.overflow = '';
      sidebarToggle?.setAttribute('aria-expanded', 'false');
    }
    sidebarToggle?.addEventListener('click', () => {
      sidebar?.classList.contains('open') ? closeSidebar() : openSidebar();
    });
    backdrop?.addEventListener('click', closeSidebar);
    sidebar?.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 1024) closeSidebar();
      });
    });

    // Nav active link
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          document.querySelectorAll('.docs-nav a').forEach(a => a.removeAttribute('aria-current'));
          const link = document.querySelector(`.docs-nav a[href="#${e.target.id}"]`);
          if (link) link.setAttribute('aria-current', 'page');
        }
      });
    }, { threshold: 0.3 });
    sections.forEach(s => observer.observe(s));

    // Accordion toggle (simple, sin @cipline/core)
    document.querySelectorAll('[data-cp-accordion-trigger]').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const panelId = btn.getAttribute('aria-controls');
        const panel = document.getElementById(panelId);
        if (panel) panel.hidden = expanded;
      });
    });

    // Tab switching (simple)
    document.querySelectorAll('[role="tab"]').forEach(tab => {
      tab.addEventListener('click', () => {
        const tablist = tab.closest('[role="tablist"]');
        tablist.querySelectorAll('[role="tab"]').forEach(t => {
          t.setAttribute('aria-selected', 'false');
          t.setAttribute('tabindex', '-1');
        });
        tab.setAttribute('aria-selected', 'true');
        tab.setAttribute('tabindex', '0');
        const panelId = tab.getAttribute('aria-controls');
        const container = tablist.closest('.cp-tabs');
        container.querySelectorAll('[role="tabpanel"]').forEach(p => { p.hidden = true; });
        const panel = document.getElementById(panelId);
        if (panel) panel.hidden = false;
      });
    });
  });
}
