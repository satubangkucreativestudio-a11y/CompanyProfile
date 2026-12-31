const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (finePointer.matches && !reducedMotion.matches) {
  const cursor = document.createElement('span');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.append(cursor);

  const updateTarget = target => {
    const element = target instanceof Element ? target : null;
    cursor.classList.toggle('is-hover', Boolean(element?.closest('a,button,[role="button"]')));
    cursor.classList.toggle('is-native', Boolean(element?.closest('input,textarea,select,[contenteditable="true"],.hang,dialog,iframe')));
  };

  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') {
      cursor.classList.add('is-native');
      return;
    }

    document.documentElement.classList.add('has-custom-cursor');
    cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0) translate(-50%,-50%)`;
    cursor.classList.add('is-visible');
    updateTarget(event.target);
  });
  document.addEventListener('pointerover', event => updateTarget(event.target));
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') cursor.classList.add('is-pressed');
  });
  addEventListener('pointerup', () => cursor.classList.remove('is-pressed'));
  addEventListener('blur', () => cursor.classList.remove('is-visible'));
  document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
}
