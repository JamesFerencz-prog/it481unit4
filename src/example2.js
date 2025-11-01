function example2(items) {
  if (!Array.isArray(items)) return 0;
  return items.filter(x => x !== null && x !== undefined).length;
}
module.exports = { example2 };
