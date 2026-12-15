// SPDX-License-Identifier: Apache-2.0
// Adapted from SRE-Buddy. Uses a generic event type independent of the original API.

export type HistoryLoadState = {
  hasOlderEvents: boolean
  loadingOlderEvents: boolean
}

const edgeThreshold = 12

function canLoadOlder(state: HistoryLoadState): boolean {
  return state.hasOlderEvents && !state.loadingOlderEvents
}

export function shouldAutoLoadOlderOnScroll(input: HistoryLoadState & { scrollTop: number }): boolean {
  return canLoadOlder(input) && input.scrollTop <= edgeThreshold
}

export function shouldAutoLoadOlderOnWheel(input: HistoryLoadState & {
  scrollTop: number
  deltaY: number
}): boolean {
  return input.deltaY < 0 && shouldAutoLoadOlderOnScroll(input)
}

export function shouldAutoLoadOlderInitially(input: HistoryLoadState & {
  waitingForResponse: boolean
  scrollHeight: number
  clientHeight: number
}): boolean {
  return canLoadOlder(input) &&
    !input.waitingForResponse &&
    input.scrollHeight <= input.clientHeight + edgeThreshold
}

export function mergeSessionEventPages<T extends { event_id?: string }>(
  older: readonly T[],
  newer: readonly T[],
): T[] {
  const seenIDs = new Set<string>()
  const merged: T[] = []
  for (const page of [older, newer]) {
    for (const event of page) {
      if (event.event_id) {
        if (seenIDs.has(event.event_id)) continue
        seenIDs.add(event.event_id)
      }
      merged.push(event)
    }
  }
  return merged
}

export function preserveScrollTopAfterPrepend(input: {
  previousScrollTop: number
  previousAnchorOffsetTop: number
  nextAnchorOffsetTop: number
}): number {
  return input.previousScrollTop + (input.nextAnchorOffsetTop - input.previousAnchorOffsetTop)
}
