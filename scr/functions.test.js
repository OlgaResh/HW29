const { sum, isEven, reverseString } = require('./functions')

describe('Функція sum()', () => {
  test('додає два додатних числа', () => {
    expect(sum(2, 3)).toBe(5)
  })

  test("додає від'ємні числа", () => {
    expect(sum(-2, -3)).toBe(-5)
  })

  test('додає 0', () => {
    expect(sum(0, 5)).toBe(5)
  })
})

describe('Функція isEven()', () => {
  test('парне число', () => {
    expect(isEven(4)).toBe(true)
  })

  test('непарне число', () => {
    expect(isEven(5)).toBe(false)
  })

  test('0 теж парне', () => {
    expect(isEven(0)).toBe(true)
  })
})

describe('Функція reverseString()', () => {
  test('звичайний рядок', () => {
    expect(reverseString('hello')).toBe('olleh')
  })

  test('одна літера', () => {
    expect(reverseString('A')).toBe('A')
  })

  test('порожній рядок', () => {
    expect(reverseString('')).toBe('')
  })

  test('не рядок', () => {
    expect(reverseString(123)).toBe(null)
  })
})
