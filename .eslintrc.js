module.exports = {
  env: {
    node: true,
    es2022: true,
  },
  extends: ['eslint:recommended', 'plugin:playwright/recommended'],
  plugins: ['playwright'],
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'commonjs',
  },
  rules: {
    'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'no-console': 'warn',
    'playwright/no-wait-for-timeout': 'warn',
    'playwright/prefer-to-have-text': 'error',
  },
};
