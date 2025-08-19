const { ObjectId } = require("mongodb");
/**
 * Validates and parses the pagination and search parameters.
 * @param {number|string} limit The number of items per page.
 * @param {number|string} page The current page number.
 * @param {string} search The search term.
 * @returns {{numLimit: number, numPage: number, searchTerm: string}} The validated and parsed parameters.
 */
function validateAndParseParams(limit, page, search) {
  const numLimit = parseInt(String(limit), 10);
  const numPage = parseInt(String(page), 10);
  const searchTerm = typeof search === "string" ? search.trim() : "";

  if (isNaN(numLimit) || numLimit <= 0) {
    const error = new Error("The 'limit' parameter must be a positive number.");
    error.status = 400;
    throw error;
  }

  if (isNaN(numPage) || numPage <= 0) {
    const error = new Error("The 'page' parameter must be a positive number.");
    error.status = 400;
    throw error;
  }
  return { numLimit, numPage, searchTerm };
}

/**
 * Validates if a given string is a valid MongoDB ObjectId.
 * @param {string} id The ID to validate.
 * @throws {Error} If the ID is not a valid MongoDB ObjectId.
 */
function validateMongoId(id) {
  if (!ObjectId.isValid(id)) {
    const error = new Error(`Invalid ID format: ${id}`);
    error.status = 400;
    throw error;
  }
}

module.exports = { validateAndParseParams, validateMongoId };
