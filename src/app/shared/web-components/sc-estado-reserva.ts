const styles = `
  :host { display: inline-block; max-width: 100%; font: inherit; }
  .badge { display: inline-flex; align-items: center; gap: .45em; padding: .5em .8em;
    border: 1px solid currentColor; border-radius: 999px; font-size: .9em;
    font-weight: 650; line-height: 1.4; overflow-wrap: anywhere;
    color: var(--sc-neutral-text, #3c4c57); background: var(--sc-neutral-bg, #eef1f3); }
  .confirmada { color: var(--sc-success-text, #16583e); background: var(--sc-success-bg, #e4f3eb); }
  .cancelada { color: var(--sc-danger-text, #8b2938); background: var(--sc-danger-bg, #fbecef); }
`;

export class ScEstadoReserva extends HTMLElement {
  static observedAttributes = ['estado'];

  private readonly badge: HTMLSpanElement;
  private readonly icon: HTMLSpanElement;
  private readonly label: HTMLSpanElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = styles;
    this.badge = document.createElement('span');
    this.icon = document.createElement('span');
    this.icon.setAttribute('aria-hidden', 'true');
    this.label = document.createElement('span');
    this.badge.append(this.icon, this.label);
    shadow.append(style, this.badge);
  }

  get estado() { return this.getAttribute('estado') ?? ''; }
  set estado(value) {
    if (value == null || value === '') this.removeAttribute('estado');
    else this.setAttribute('estado', String(value));
  }

  connectedCallback() {
    this.setAttribute('role', 'status');
    this.setAttribute('aria-live', 'polite');
    this.setAttribute('aria-atomic', 'true');
    this.render();
  }

  attributeChangedCallback() { this.render(); }

  disconnectedCallback() {
    // Elemento de solo lectura: no instala listeners, timers ni suscripciones.
  }

  render() {
    const states: Record<string, string[]> = {
      CONFIRMADA: ['confirmada', '✓', 'Reserva confirmada'],
      CANCELADA: ['cancelada', '×', 'Reserva cancelada'],
    };
    const [className, icon, label] = Object.hasOwn(states, this.estado)
      ? states[this.estado]
      : ['', '—', this.estado ? 'Estado desconocido' : 'Sin estado'];
    this.badge.className = `badge ${className}`;
    this.icon.textContent = icon;
    this.label.textContent = label;
  }
}
