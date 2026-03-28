const DEFAULT_NUMBER = '919876543210'

export function getWhatsAppNumber() {
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || DEFAULT_NUMBER
  return String(raw).replace(/\D/g, '')
}

/**
 * @param {string} message
 */
export function getWhatsAppOrderUrl(message) {
  const phone = getWhatsAppNumber()
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

/**
 * @param {{ name: string; price: number; slug: string; quantity?: number }} product
 */
export function buildOrderMessage(product) {
  const qty = product.quantity ?? 1
  const lines = [
    'Hello! I would like to place an order:',
    '',
    `Product: ${product.name}`,
    `Price (indicative): ₹${product.price.toLocaleString('en-IN')}`,
    `Quantity: ${qty}`,
    `Link: ${typeof window !== 'undefined' ? window.location.origin : ''}/product/${product.slug}`,
    '',
    'Please confirm availability and payment options. Thank you!',
  ]
  return lines.join('\n')
}
