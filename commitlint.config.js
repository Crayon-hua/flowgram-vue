/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Chinese subjects + proper nouns (Vue, Layer, …) need a slightly longer header
    'header-max-length': [2, 'always', 100],
    // Default case rules are Latin-oriented; Chinese + 专有名词 would fail
    'subject-case': [0],
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'chore', 'docs', 'refactor', 'test', 'build', 'ci'],
    ],
  },
};
