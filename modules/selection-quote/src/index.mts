// SPDX-License-Identifier: Apache-2.0
// Adapted from SRE-Buddy. Selects text within a DOM container and formats it as Markdown.

export function readSelection(selection: Selection | null, container: HTMLElement): string | null {
  if (!selection || selection.isCollapsed || selection.rangeCount !== 1) return null

  const { anchorNode, focusNode } = selection
  if (!anchorNode || !focusNode || !container.contains(anchorNode) || !container.contains(focusNode)) {
    return null
  }

  for (const node of [anchorNode, focusNode]) {
    const element = node.nodeType === 1 ? (node as Element) : node.parentElement
    if (element?.closest('input, textarea, [contenteditable]:not([contenteditable="false"])')) {
      return null
    }
  }

  return selection.toString().trim() || null
}

export function quotePreview(text: string, maxChars = 36): string {
  const chars = Array.from(text.replace(/\s+/g, " ").trim())
  const limit = Number.isFinite(maxChars) ? Math.max(0, Math.floor(maxChars)) : 36
  if (limit === 0) return ""
  if (chars.length <= limit) return chars.join("")
  return `${chars.slice(0, limit - 1).join("").trimEnd()}…`
}

export function formatQuote(text: string): string {
  const trimmed = text.trim()
  if (!trimmed) return ""
  return trimmed.split(/\r\n|\r|\n/).map((line) => `> ${line}`).join("\n")
}
