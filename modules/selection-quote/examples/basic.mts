import { formatQuote, quotePreview, readSelection } from "../src/index.mts"

// Call from a quote button while the text in the message container is selected.
export function quoteSelectedText(container: HTMLElement) {
  const text = readSelection(container.ownerDocument.getSelection(), container)
  return text ? { preview: quotePreview(text), markdown: formatQuote(text) } : null
}
