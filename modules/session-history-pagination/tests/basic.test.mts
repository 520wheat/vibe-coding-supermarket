import assert from "node:assert/strict"
import { test } from "node:test"
import {
  mergeSessionEventPages,
  preserveScrollTopAfterPrepend,
  shouldAutoLoadOlderInitially,
  shouldAutoLoadOlderOnScroll,
  shouldAutoLoadOlderOnWheel,
} from "../src/index.mts"

const loadState = { hasOlderEvents: true, loadingOlderEvents: false }

test("scroll and upward wheel trigger loading only near the top", () => {
  assert.equal(shouldAutoLoadOlderOnScroll({ ...loadState, scrollTop: 12 }), true)
  assert.equal(shouldAutoLoadOlderOnScroll({ ...loadState, scrollTop: 13 }), false)
  assert.equal(shouldAutoLoadOlderOnScroll({ ...loadState, scrollTop: 0, loadingOlderEvents: true }), false)
  assert.equal(shouldAutoLoadOlderOnWheel({ ...loadState, scrollTop: 0, deltaY: -1 }), true)
  assert.equal(shouldAutoLoadOlderOnWheel({ ...loadState, scrollTop: 0, deltaY: 1 }), false)
  assert.equal(shouldAutoLoadOlderOnWheel({ ...loadState, scrollTop: 0, deltaY: -1, hasOlderEvents: false }), false)
})

test("an initially short list loads older pages only when idle", () => {
  const state = { ...loadState, waitingForResponse: false, scrollHeight: 312, clientHeight: 300 }
  assert.equal(shouldAutoLoadOlderInitially(state), true)
  assert.equal(shouldAutoLoadOlderInitially({ ...state, waitingForResponse: true }), false)
  assert.equal(shouldAutoLoadOlderInitially({ ...state, scrollHeight: 313 }), false)
})

test("keeps event order, prefers the first matching ID and retains events without IDs", () => {
  const older = [{ event_id: "demo-1", text: "较早版本" }, { text: "早期无 ID 事件" }]
  const newer = [
    { event_id: "demo-1", text: "重复事件" },
    { event_id: "demo-2", text: "最近消息" },
    { text: "近期无 ID 事件" },
  ]
  assert.deepEqual(mergeSessionEventPages(older, newer), [...older, newer[1], newer[2]])
  assert.deepEqual(mergeSessionEventPages([], []), [])
})

test("compensates for the change in position of the same anchor", () => {
  assert.equal(preserveScrollTopAfterPrepend({
    previousScrollTop: 8,
    previousAnchorOffsetTop: 20,
    nextAnchorOffsetTop: 140,
  }), 128)
})
