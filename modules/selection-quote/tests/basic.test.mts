import assert from "node:assert/strict"
import { test } from "node:test"
import { quoteSelectedText } from "../examples/basic.mts"
import { formatQuote, quotePreview, readSelection } from "../src/index.mts"

const inside = { nodeType: 3, parentElement: { closest: () => null } } as unknown as Node
const editable = { nodeType: 3, parentElement: { closest: () => ({}) } } as unknown as Node
const outside = {} as Node
const selection = {
  isCollapsed: false,
  rangeCount: 1,
  anchorNode: inside,
  focusNode: inside,
  toString: () => "  示例消息  ",
}
const container = {
  contains: (node: Node) => node === inside || node === editable,
  ownerDocument: { getSelection: () => selection },
} as unknown as HTMLElement

test("returns a trimmed selection within the message container", () => {
  assert.equal(readSelection(selection as Selection, container), "示例消息")
  assert.deepEqual(quoteSelectedText(container), { preview: "示例消息", markdown: "> 示例消息" })
})

test("ignores empty, out-of-scope and editable selections", () => {
  assert.equal(readSelection(null, container), null)
  assert.equal(readSelection({ ...selection, isCollapsed: true } as Selection, container), null)
  assert.equal(readSelection({ ...selection, focusNode: outside } as Selection, container), null)
  assert.equal(readSelection({ ...selection, focusNode: editable } as Selection, container), null)
  assert.equal(readSelection({ ...selection, toString: () => "  " } as Selection, container), null)
})

test("limits the preview by Unicode code point including the ellipsis", () => {
  assert.equal(quotePreview("  示例   消息  "), "示例 消息")
  assert.equal(quotePreview("🧪测试一下", 3), "🧪测…")
  assert.equal(quotePreview("示例", 0), "")
})

test("formats each line as Markdown, preserving paragraph breaks", () => {
  assert.equal(formatQuote("第一行\r\n\r\n第二行"), "> 第一行\n> \n> 第二行")
  assert.equal(formatQuote("  "), "")
})
