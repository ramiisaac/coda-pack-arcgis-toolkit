const globals = require('globals');
const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const prettier = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');

// Create a clean globals object without problematic whitespace
const cleanGlobals = {
    ...globals.node,
    // Add Coda Pack SDK globals
    coda: false,
    // Keep browser globals we need
    console: false,
};

module.exports = [
    // Prettier configuration
    {
        files: ['**/*.{js,mjs,cjs,ts,tsx}'],
        plugins: {
            prettier: prettier,
        },
        rules: {
            'prettier/prettier': ['error', {
                semi: true,
                singleQuote: true,
                printWidth: 120,
                trailingComma: 'all',
                tabWidth: 2,
                useTabs: false,
                endOfLine: 'auto',
                bracketSpacing: true,
                arrowParens: 'avoid'
            }],
            ...prettierConfig.rules,
        },
    },

    // Base JavaScript configuration
    {
        files: ['**/*.{js,mjs,cjs}', 'eslint.config.js'],
        languageOptions: {
            sourceType: 'module',
            ecmaVersion: 'latest',
            globals: cleanGlobals,
        },
        ...js.configs.recommended,
    },

    // TypeScript configuration
    {
        files: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.test.ts', 'src/**/*.test.tsx'],
        languageOptions: {
            parser: tsParser,
            parserOptions: {
                ecmaVersion: 2020,
                sourceType: 'module',
                tsconfigRootDir: __dirname,
                project: ['./tsconfig.json'],
            },
            globals: cleanGlobals,
        },
        plugins: {
            '@typescript-eslint': tsPlugin,
        },
        rules: {
            ...tsPlugin.configs.recommended.rules,
            ...tsPlugin.configs['recommended-requiring-type-checking'].rules,
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unsafe-assignment': 'off',
            '@typescript-eslint/no-unsafe-member-access': 'off',
            '@typescript-eslint/no-unsafe-call': 'off',
            '@typescript-eslint/no-unsafe-return': 'off',
            '@typescript-eslint/no-unsafe-argument': 'off',
            '@typescript-eslint/no-empty-function': 'off',
            '@typescript-eslint/no-unused-vars': [
                'off',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                },
            ],
        },
    },

    // Ignore patterns
    {
        ignores: [
            'dist/**',
            'node_modules/**',
            'coverage/**',
            '*.config.js',
            '*.d.ts',
            '.tmp/**',
        ],
    }
];
