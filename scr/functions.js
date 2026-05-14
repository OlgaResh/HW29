function sum(a, b) {
  return a + b
}

function isEven(num) {
  return num % 2 === 0
}

function reverseString(str) {
  if (typeof str !== 'string') {
    return null
  }

  return str.split('').reverse().join('')
}

module.exports = {
  sum,
  isEven,
  reverseString,
}
