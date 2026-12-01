/**
 * SwipeDismiss — Gesto táctil para cerrar Bottom Sheets con física de amortiguación.
 * Deslizar hacia abajo > 40% de la altura o con velocidad > 500px/s cierra el sheet.
 */

export interface SwipeDismissOptions {
  onDismiss: () => void;
  /** Fracción de la altura que activa el cierre (0–1). Default: 0.4 */
  threshold?: number;
  /** Velocidad mínima en px/s para cierre rápido. Default: 500 */
  velocityThreshold?: number;
}

export function createSwipeDismiss(
  container: HTMLElement,
  options: SwipeDismissOptions,
): () => void {
  const { onDismiss, threshold = 0.4, velocityThreshold = 500 } = options;

  let startY = 0;
  let lastY = 0;
  let lastTime = 0;
  let velocity = 0;
  let dragging = false;

  const onStart = (e: TouchEvent): void => {
    startY = e.touches[0]!.clientY;
    lastY = startY;
    lastTime = Date.now();
    velocity = 0;
    dragging = true;
    container.style.transition = 'none';
  };

  const onMove = (e: TouchEvent): void => {
    if (!dragging) return;
    const y = e.touches[0]!.clientY;
    const delta = y - startY;
    if (delta < 0) return; // no permitir arrastre hacia arriba

    const now = Date.now();
    const dt = now - lastTime;
    if (dt > 0) velocity = (y - lastY) / (dt / 1000);
    lastY = y;
    lastTime = now;

    container.style.transform = `translateY(${delta}px)`;
  };

  const onEnd = (): void => {
    if (!dragging) return;
    dragging = false;
    const delta = lastY - startY;
    const height = container.offsetHeight;
    const shouldDismiss = delta > height * threshold || velocity > velocityThreshold;

    container.style.transition = '';
    if (shouldDismiss) {
      container.style.transform = `translateY(${height}px)`;
      container.addEventListener('transitionend', onDismiss, { once: true });
    } else {
      container.style.transform = '';
    }
  };

  container.addEventListener('touchstart', onStart, { passive: true });
  container.addEventListener('touchmove', onMove, { passive: true });
  container.addEventListener('touchend', onEnd);
  container.addEventListener('touchcancel', onEnd);

  return () => {
    container.removeEventListener('touchstart', onStart);
    container.removeEventListener('touchmove', onMove);
    container.removeEventListener('touchend', onEnd);
    container.removeEventListener('touchcancel', onEnd);
    container.style.transform = '';
    container.style.transition = '';
  };
}
