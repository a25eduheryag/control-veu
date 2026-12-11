/**
 * Funció PURA: rep un text i retorna un objecte que descriu la comanda.
 * No sap res de Vue, del micròfon ni de la interfície.
 */
export function parseCommand(text) {
  const command = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (command.includes('saluda')) return { type: 'greet' }
  if (command.includes('ajuda')) return { type: 'help' }
  if (command.includes('esborra') || command.includes('borrar')) return { type: 'reset' }
  if (command.includes('mode fosc')) return { type: 'dark' }
  if (command.includes('mode clar')) return { type: 'light' }

  return { type: 'unknown', text }
}