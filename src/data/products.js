/** @typedef {'dresses' | 'hampers'} Category */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} slug
 * @property {Category} category
 * @property {string} subCategory
 * @property {string} name
 * @property {number} price
 * @property {string} shortDescription
 * @property {string} description
 * @property {string} image
 */

export const dressFilters = [
  { key: 'all', label: 'All' },
  { key: 'kasavu', label: 'Kasavu' },
  { key: 'mundu', label: 'Set Mundu' },
  { key: 'bridal', label: 'Bridal' },
]

export const hamperFilters = [
  { key: 'all', label: 'All' },
  { key: 'wedding', label: 'Wedding' },
  { key: 'festive', label: 'Festive' },
  { key: 'corporate', label: 'Corporate' },
]

/**
 * @param {Product[]} list
 * @param {{ category?: Category; subCategory?: string; search?: string }} opts
 */
export function filterProducts(list, { category, subCategory, search }) {
  let out = list
  if (category) {
    out = out.filter((p) => p.category === category)
  }
  if (subCategory && subCategory !== 'all') {
    out = out.filter((p) => p.subCategory === subCategory)
  }
  if (search && search.trim()) {
    const q = search.trim().toLowerCase()
    out = out.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }
  return out
}
