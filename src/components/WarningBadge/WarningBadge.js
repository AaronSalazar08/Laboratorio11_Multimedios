import styles from "./WarningBadge.css" with { type: "css" };

class WarningBadge extends HTMLElement {
  // Declara qué atributos observar — cuando cambien dispara attributeChangedCallback
  static get observedAttributes() {
    return ["pulsing", "message"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  // Atributos reactivos: re-renderiza cada vez que "pulsing" o "message" cambian
  attributeChangedCallback(name, old, now) {
    if (this.isConnected) this.render();
  }

  connectedCallback() {
    this.render();
  }

  get isPulsing() {
    return this.hasAttribute("pulsing");
  }

  get message() {
    return this.getAttribute("message");
  }

  render() {
    const content = this.message
      ? `<span class="message" part="message">${this.message}</span>`
      : `<slot></slot>`;

    this.shadowRoot.setHTMLUnsafe(/* html */`
      <div class="badge" part="badge">
        <span class="icon" part="icon">⚠️</span>
        ${content}
      </div>
    `);
  }
}

customElements.define("warning-badge", WarningBadge);
