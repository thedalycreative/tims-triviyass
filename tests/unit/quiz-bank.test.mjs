import { test } from 'node:test';
import assert from 'node:assert/strict';
import { questions, categories, categoryGroups, makeQuizQuestions } from '../../quiz-bank.js';

test('every question has 4 different answers and a known topic', () => {
  for (const q of questions) {
    assert.equal(q.answers.length, 4, q.question);
    assert.equal(new Set(q.answers).size, 4, q.question);
    assert.ok(categories.includes(q.category), q.category);
    assert.ok(q.explanation, q.question);
  }
});

test('no duplicate questions', () => {
  assert.equal(new Set(questions.map(q => q.question)).size, questions.length);
});

test('every topic has at least 10 questions', () => {
  for (const g of categoryGroups) for (const c of g.categories) assert.ok(c.count >= 10, c.name);
});

test('a game keeps the right answer marked after shuffling and mixes topics evenly', () => {
  const picked = makeQuizQuestions(['Drag', 'Christmas'], 10);
  assert.equal(picked.length, 10);
  for (const q of picked) {
    const original = questions.find(o => o.question === q.question);
    assert.equal(q.answers[q.correct], original.answers[0]);
  }
  assert.equal(picked.filter(q => q.category === 'Drag').length, 5);
});

test('asking for more questions than exist explains the problem', () => {
  assert.throws(() => makeQuizQuestions(['Easter'], 30), /Only 10 questions/);
});
