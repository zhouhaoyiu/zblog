import assert from 'node:assert/strict'
import test from 'node:test'

import { detectMobile } from '../src/utils/index.ts'

for (const [label, agents, expected] of [
  ['mobile', ['Linux; Android 14', 'iPhone; CPU iPhone OS', 'ipad', 'Windows Phone 10.0'], true],
  ['desktop and empty', ['Macintosh; Intel Mac OS X', 'Windows NT 10.0; Win64; x64', ''], false]
]) {
  test('detects ' + label + ' user agents', t => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
    t.after(() => {
      if (original) Object.defineProperty(globalThis, 'navigator', original)
      else delete globalThis.navigator
    })
    for (const userAgent of agents) {
      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { userAgent } })
      assert.equal(detectMobile(), expected, userAgent)
    }
  })
}
