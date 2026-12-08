import { hora } from '../../core/presentacion-reserva';

export class ScBloqueHorario extends HTMLElement {
  static observedAttributes = ['inicio', 'fin', 'seleccionado', 'deshabilitado'];

  private readonly button: HTMLButtonElement;
  private readonly time: HTMLSpanElement;
  private readonly status: HTMLSpanElement;
  private readonly onClick: () => void;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const style = document.createElement('style');
    style.textContent = `
      :host { display: block; font: inherit; }
      button { box-sizing: border-box; width: 100%; min-height: 64px; padding: .65rem .8rem;
        border: 1px solid #778d7f; border-radius: .65rem; background: #fff;
        color: var(--sc-ink, #20392d); font: inherit; cursor: pointer; text-align: center; }
      button:hover:not(:disabled) { background: #eef4ed; }
      button[aria-pressed="true"] { background: var(--sc-primary, #194e3c); color: #fff; border-color: var(--sc-primary, #194e3c); }
      button[aria-pressed="true"]:hover:not(:disabled) { background: #143e2d; }
      button:focus-visible { outline: 3px solid var(--sc-focus, #97540a); outline-offset: 3px; }
      button:disabled { cursor: default; background: #f0f2ef; color: #536258; border-color: #a8b3ab; }
      .status { display: block; font-size: .75em; margin-top: .2rem; }
    `;
    this.button = document.createElement('button');
    this.button.type = 'button';
    this.time = document.createElement('span');
    this.status = document.createElement('span');
    this.status.className = 'status';
    this.button.append(this.time, this.status);
    shadow.append(style, this.button);
    this.onClick = () => {
      if (this.button.disabled) return;
      this.dispatchEvent(new CustomEvent('horario-seleccionado', {
        detail: { inicio: this.inicio, fin: this.fin }, bubbles: true, composed: true,
      }));
    };
  }

  get inicio() { return this.getAttribute('inicio') ?? ''; }
  set inicio(value) { this.setAttribute('inicio', value ?? ''); }
  get fin() { return this.getAttribute('fin') ?? ''; }
  set fin(value) { this.setAttribute('fin', value ?? ''); }
  get seleccionado() { return this.hasAttribute('seleccionado'); }
  set seleccionado(value) { this.toggleAttribute('seleccionado', Boolean(value)); }
  get deshabilitado() { return this.hasAttribute('deshabilitado'); }
  set deshabilitado(value) { this.toggleAttribute('deshabilitado', Boolean(value)); }

  connectedCallback() { this.button.addEventListener('click', this.onClick); this.render(); }
  disconnectedCallback() { this.button.removeEventListener('click', this.onClick); }
  attributeChangedCallback() { this.render(); }

  render() {
    const inicio = hora(this.inicio);
    const fin = hora(this.fin);
    const valid = inicio && fin && inicio < fin;
    this.button.disabled = this.deshabilitado || !valid;
    this.button.setAttribute('aria-pressed', String(this.seleccionado));
    this.time.textContent = valid ? `${inicio} a ${fin}` : 'Horario no disponible';
    this.status.textContent = this.button.disabled ? 'No seleccionable' : this.seleccionado ? 'Seleccionado' : 'Disponible';
  }
}
