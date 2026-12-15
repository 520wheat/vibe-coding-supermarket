import {
  mergeSessionEventPages,
  preserveScrollTopAfterPrepend,
  shouldAutoLoadOlderOnScroll,
} from "../src/index.mts"

const shouldLoad = shouldAutoLoadOlderOnScroll({
  scrollTop: 8,
  hasOlderEvents: true,
  loadingOlderEvents: false,
})

if (shouldLoad) {
  const older = [{ event_id: "demo-1", text: "早期消息" }, { event_id: "demo-2", text: "分页边界" }]
  const current = [{ event_id: "demo-2", text: "分页边界" }, { event_id: "demo-3", text: "最近消息" }]
  const events = mergeSessionEventPages(older, current)

  // In a UI, measure the same visible element before and after rendering the merged list.
  const scrollTop = preserveScrollTopAfterPrepend({
    previousScrollTop: 8,
    previousAnchorOffsetTop: 20,
    nextAnchorOffsetTop: 140,
  })
  console.log({ events, scrollTop })
}
