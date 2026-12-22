const js = require('@eslint/js')
const globals = require('globals')
module.exports = [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  { files: ['**/*.cjs'], languageOptions: { globals: globals.node } },
  {
    files: ['*.js'],
    languageOptions: { sourceType: 'script', globals: globals.browser },
    // Classic scripts share globals. TypeScript checks names across files.
    rules: { 'no-undef': 'off', 'no-unused-vars': ['error', { vars: 'local' }] }
  }
]
