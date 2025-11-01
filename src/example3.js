function example3(text) {
  if (typeof text !== 'string') return '';
  return text.trim().toUpperCase();
}
module.exports = { example3 };
