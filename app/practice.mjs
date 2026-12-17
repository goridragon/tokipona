export function grade(answers, choices) {
  const correct = answers.map((answer, index) => answer === choices[index]);
  return { correct, score: correct.filter(Boolean).length };
}

export function makePair(matched, word, meaning) {
  return word && word === meaning && !matched.includes(word) ? [...matched, word] : matched;
}

export function inOrder(expected, placed) {
  return placed.length === expected.length && expected.every((word, index) => word === placed[index]);
}
