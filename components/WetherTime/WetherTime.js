import styles from "./WetherTime.css" with { type: "css" };

const LOCATION = "liberia+guanacaste";
const API_URL = `https://goweather.xyz/v2/weather/${LOCATION}`;

class WetherTime extends HTMLElement {
  data = {};

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.adoptedStyleSheets.push(styles);
  }

  async init() {
    try {
      const response = await fetch(API_URL);
      this.data = await response.json();
    } catch {
      this.data = { temperature: "N/A", description: "Sin datos" };
    }
    this.render();
  }

  connectedCallback() {
    this.render();   // muestra los loaders primero
    this.init();     // luego carga los datos
  }

  get temperature() { return this.data?.temperature; }
  get description()  { return this.data?.description; }

  render() {
    if (!this.temperature) {
      this.shadowRoot.setHTMLUnsafe(/* html */`
        <div class="weather loading-state">
          <div class="loader"></div>
          <div class="loader"></div>
          <div class="loader"></div>
        </div>
      `);
    } else {
      this.shadowRoot.setHTMLUnsafe(/* html */`
        <div class="weather" part="weather">
          <p class="city"        part="city">Liberia</p>
          <p class="temperature" part="temperature">${this.temperature}</p>
          <p class="description" part="description">${this.description}</p>
        </div>
      `);
    }
  }
}

customElements.define("weather-time", WetherTime);
