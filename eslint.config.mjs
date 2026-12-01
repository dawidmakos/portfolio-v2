import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            {
              target: './src/features/home',
              from: './src/features',
              except: ['./home'],
            },
            {
              target: './src/features/projects',
              from: './src/features',
              except: ['./projects'],
            },
            {
              target: './src/features/contact',
              from: './src/features',
              except: ['./contact'],
            },
            {
              target: './src/features/about',
              from: './src/features',
              except: ['./about'],
            },
            { target: './src/features', from: './src/app' },
            {
              target: ['./src/components', './src/i18n'],
              from: ['./src/features', './src/app'],
            },
          ],
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
]);

export default eslintConfig;
