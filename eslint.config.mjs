import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,
  {
    rules: {
      indent: ['error', 2],
      'no-console': 'warn',
      'no-dupe-keys': 'error',
      'no-duplicate-imports': 'error',
      'no-unused-vars': 'error',
      semi: ['error', 'always'],
      'no-trailing-spaces': 'error',
      'no-multi-spaces': 'error',
      "no-multiple-empty-lines": [
        "error",
        {
          max: 1,   
          maxEOF: 1,
          maxBOF: 0,
        },
      ],
      'max-len': ['error', { code: 80 }],
      'eol-last': 'error',
      'semi-spacing': ['error', { before: false, after: true }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
