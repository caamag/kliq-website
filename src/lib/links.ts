export const WHATSAPP_NUMBER = '5511966197683'

export const waLink = (text = 'Olá, Kliq! Quero falar sobre o meu projeto.') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const CTA_LABEL = 'Fale sobre o seu projeto'
