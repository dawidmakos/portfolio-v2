import { readdirSync } from 'node:fs';
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            ...readdirSync(new URL('./src/features', import.meta.url)).map(
              (feature) => {
                return {
                  target: `./src/features/${feature}`,
                  from: './src/features',
                  except: [`./${feature}`],
                };
              },
            ),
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
  globalIgnores(['.impeccable/']),
]);
