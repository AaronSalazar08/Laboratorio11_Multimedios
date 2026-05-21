import styles from "./UserDashboard.css" with { type: "css" };

class UserDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  connectedCallback() {
    this.shadowRoot.setHTMLUnsafe(/* html */`
      <div class="dashboard">
        <div class="top">
          <slot name="card"></slot>
          <slot name="weather"></slot>
        </div>
        <slot name="badge"></slot>
      </div>
    `);

    // Captura el evento "greet" que dispara user-card y pasa el valor a warning-badge
    this.addEventListener("greet", (e) => {
      const badge = this.querySelector("warning-badge");
      if (!badge) return;

      badge.setAttribute("pulsing", "");
      badge.setAttribute("message", `¡Hola, ${e.detail.name}!`);
    });
  }
}

customElements.define("user-dashboard", UserDashboard);
