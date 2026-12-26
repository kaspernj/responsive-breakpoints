// @ts-check
export const View = "NativeView"
/** @type {Set<() => void>} */
const listeners = new Set()
export const Dimensions = {
  width: 375,
  get() { return {width: this.width} },
  /**
   * @param {string} event Native event name.
   * @param {() => void} callback Dimension listener.
   * @returns {{remove: () => void}} Listener subscription.
   */
  addEventListener(event, callback) {
    listeners.add(callback)
    return {remove: () => listeners.delete(callback)}
  },
  /** @param {number} width Simulated viewport width. */
  resize(width) {
    this.width = width
    for (const listener of listeners) listener()
  }
}
