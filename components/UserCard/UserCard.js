import styles from "./UserCard.css" with { type: "css" };

const template = document.createElement("template");
template.setHTMLUnsafe(/* html */`
  <div class="card" part="card">
    <img class="avatar" part="avatar" alt="Avatar">
    <div class="info" part="info">
      <h2 class="name" part="name"></h2>
      <p class="role" part="role"></p>
    </div>
    <button class="btn" part="button">Saludar</button>
  </div>
`);

class UserCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  connectedCallback() {
    const name = this.getAttribute("name") ?? "Usuario";
    const role = this.getAttribute("role") ?? "";

    const html = template.content.cloneNode(true);
    html.querySelector(".name").textContent = name;
    html.querySelector(".role").textContent = role;

    const img = html.querySelector(".avatar");
    img.src = new URL("../../assets/avatar.jpg", import.meta.url).href;
    img.alt = name;

    // El botón dispara un CustomEvent que burbujea hasta user-dashboard
    html.querySelector(".btn").addEventListener("click", () => {
      this.dispatchEvent(new CustomEvent("greet", {
        bubbles: true,
        composed: true,
        detail: { name },
      }));
    });

    this.shadowRoot.append(html);
  }
}

customElements.define("user-card", UserCard);
