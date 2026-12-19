/* Аддитивная Astro-интеграция: подключает UX-слой ко всем страницам. */
export default function uxIntegration() {
  return {
    name: 'astrofolik-ux',
    hooks: {
      'astro:config:setup': ({ injectScript }) => {
        injectScript('page', 'import "/src/ux/ux.css";');
        injectScript('page', 'import "/src/ux/a11y.js";');
        injectScript('page', 'import "/src/ux/ux.js";');
      },
    },
  };
}
