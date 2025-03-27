import { DrawLayer } from "pdfjs-lib";

/**
 * @typedef {Object} DrawLayerBuilderOptions
 * @property {number} pageIndex
 */

/**
 * @typedef {Object} DrawLayerBuilderRenderOptions
 * @property {string} [intent] - The default value is "display".
 */

class DrawLayerBuilder {
  #overlay = null;

  /**
   * @param {DrawLayerBuilderOptions} options
   */
  constructor(options) {
    this.pageIndex = options.pageIndex;
  }

  /**
   * @param {DrawLayerBuilderRenderOptions} options
   * @returns {Promise<void>}
   */
  async render({ intent = "display" }) {
    if (intent !== "display" || this.#overlay || this._cancelled) {
      return;
    }
    
    this.#overlay = document.createElement("div");
    this.#overlay.style.position = "absolute";
    this.#overlay.style.top = "0";
    this.#overlay.style.left = "0";
    this.#overlay.style.width = "100%";
    this.#overlay.style.height = "100%";
    this.#overlay.style.backgroundColor = "black";
    this.#overlay.style.opacity = "0.5"; // Adjust opacity as needed
    this.#overlay.style.pointerEvents = "none";
  }

  cancel() {
    this._cancelled = true;

    if (!this.#overlay) {
      return;
    }
    this.#overlay.remove();
    this.#overlay = null;
  }

  setParent(parent) {
    if (this.#overlay) {
      parent.appendChild(this.#overlay);
    }
  }

  getDrawLayer() {
    return this.#overlay;
  }
}

export { DrawLayerBuilder };
