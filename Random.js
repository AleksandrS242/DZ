function roll(dice) {
  const map = { d4:4, d6:6, d8:8, d10:10, d12:12, d16:16, d20:20 };
  const n = map[dice];
  if (!n) throw new Error('Недопустимый тип кубика');
  return Math.floor(Math.random() * n) + 1;
}
console.log(roll('d20'));