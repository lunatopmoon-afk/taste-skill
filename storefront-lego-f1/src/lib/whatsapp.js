// Ventas por WhatsApp: el cliente elige cómo pagar y se abre el chat con el mensaje listo.
// Número con código de país, solo dígitos (ej. 584121234567). Se puede cambiar en Vercel
// con la variable VITE_WHATSAPP_NUMBER sin tocar el código.
export const WHATSAPP_NUMBER = String(import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')

export const PAYMENT_METHODS = ['PayPal', 'Binance (USDT)', 'Zinli', 'Wally', 'Zelle', 'Otro método']

export function whatsappLink(text) {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://wa.me/'
  return `${base}?text=${encodeURIComponent(text)}`
}

export function orderMessage({ title, price, finish, method }) {
  const item = finish ? `${title} (${finish})` : title
  return [
    `Hola, quiero comprar el ${item}${price && /\d/.test(price) ? ` de ${price}` : ''}.`,
    method === 'Otro método'
      ? 'Quisiera acordar otro método de pago.'
      : `Método de pago: ${method}.`,
    '¿Me indican cómo hacer el pago y el envío, por favor? Gracias.',
  ].join('\n')
}
