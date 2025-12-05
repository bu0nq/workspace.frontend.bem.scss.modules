import { parse } from "node:path";

export default class {
  block = "root";
  element = "__";
  modifier = "_";

  /**
   * @param property
   * @param filename
   */
  constructor(property, filename) {
    this.property = property;
    this.filename = filename;
  }

  /**
   * @returns {string}
   */
  run = () => {
    if (this.isBlock()) {
      if (this.isElement() || this.isModifier()) {
        return this.getBlock() + this.getProperty().replace(this.block, "");
      }

      return this.getBlock();
    }

    return this.getProperty();
  };

  /**
   * @returns {string}
   */
  getProperty = () => {
    return this.property;
  };

  /**
   * @returns {string}
   */
  getBlock = () => {
    return parse(this.filename)
      ?.name?.replace(/\.module$/, "")
      .split(/(?=[A-Z])/)
      .join("-")
      .toLowerCase();
  };

  /**
   * @returns {boolean}
   */
  isBlock = () => {
    return this.getProperty().startsWith(this.block);
  };

  /**
   * @returns {boolean}
   */
  isElement = () => {
    return this.getProperty().startsWith(this.block + this.element);
  };

  /**
   * @returns {boolean}
   */
  isModifier = () => {
    return this.getProperty().startsWith(this.block + this.modifier);
  };

  /**
   * @param {string} block
   * @param {string} element
   * @param {string} modifier
   * @returns {this}
   */
  setFormat = (block, element, modifier) => {
    return this.setBlock(block).setElement(element).setModifier(modifier);
  };

  /**
   * @param {string} value
   * @returns {this}
   */
  setBlock = (value) => {
    this.block = value;

    return this;
  };

  /**
   * @param {string} value
   * @returns {this}
   */
  setElement = (value) => {
    this.element = value;

    return this;
  };

  /**
   * @param {string} value
   * @returns {this}
   */
  setModifier = (value) => {
    this.modifier = value;

    return this;
  };
}
