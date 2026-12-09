/**
 * Sample business logic module for unit testing and coverage validation.
 */
class Calculator {
  /**
   * Add two numbers.
   * @param {number} a
   * @param {number} b
   * @returns {number}
   */
  add(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number' || Number.isNaN(a) || Number.isNaN(b)) {
      throw new TypeError('Both arguments must be valid numbers');
    }
    return a + b;
  }

  /**
   * Return application metadata matching health/status format.
   * @returns {{ name: string, version: string, status: string }}
   */
  getAppInfo() {
    return {
      name: 'opstree-nodejs-app',
      version: '1.0.0',
      status: 'healthy'
    };
  }
}

module.exports = { Calculator };
