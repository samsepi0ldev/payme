export function randomColorHex(): string {
  const cor = Math.floor(Math.random() * 16777215).toString(16)
  return `#${cor.padStart(6, '0')}`
}
