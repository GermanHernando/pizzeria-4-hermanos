import { useEffect } from 'react';

const useScrollReveal = () => {
  useEffect(() => {
    const selector = '[data-reveal], [data-reveal-grupo]';

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entradas) => {
            entradas.forEach((entrada) => {
              if (entrada.isIntersecting) {
                entrada.target.classList.add('revelado');
                observer.unobserve(entrada.target);
              }
            });
          },
          { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
        )
      : null;

    const mostrarAlEntrar = (elemento) => {
      if (elemento.classList.contains('revelado')) {
        return;
      }

      const limite = elemento.getBoundingClientRect();
      const estaEnPantalla =
        limite.bottom > 0 &&
        limite.top < window.innerHeight &&
        limite.right > 0 &&
        limite.left < window.innerWidth;

      if (observer && !estaEnPantalla) {
        observer.observe(elemento);
      } else {
        elemento.classList.add('revelado');
        observer?.unobserve(elemento);
      }
    };

    const observarElementos = (raiz) => {
      if (raiz.matches?.(selector)) {
        mostrarAlEntrar(raiz);
      }

      raiz.querySelectorAll?.(selector).forEach((elemento) => {
        mostrarAlEntrar(elemento);
      });
    };

    document.querySelectorAll(selector).forEach(mostrarAlEntrar);

    const menu = document.getElementById('menu');
    const mutaciones = menu && new MutationObserver((entradas) => {
      entradas.forEach((entrada) => {
        entrada.addedNodes.forEach((nodo) => {
          if (nodo.nodeType === Node.ELEMENT_NODE) {
            observarElementos(nodo);
          }
        });
      });
    });
    mutaciones?.observe(menu, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutaciones?.disconnect();
    };
  }, []);
};

export default useScrollReveal;