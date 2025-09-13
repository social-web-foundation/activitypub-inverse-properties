import inverseProp from '../index.js'
import AS2 from 'activitystrea.ms'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

describe('Module initialisation', () => {
  it('has an init() function in the default export', () => {
    assert.ok(inverseProp.init)
  })
  it('can be used by AS2', () => {
    assert.doesNotThrow(() => AS2.use(inverseProp))
  })
})
