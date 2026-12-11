import jsPlugin from "@eslint/js";
import typescriptEslint from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import prettierConfig from "eslint-config-prettier";
import importPlugin from "eslint-plugin-import-x";
import jsdocPlugin from "eslint-plugin-jsdoc";
import nodePlugin from "eslint-plugin-n";
import perfectionist from "eslint-plugin-perfectionist";
import prettierPlugin from "eslint-plugin-prettier";
import unusedImports from "eslint-plugin-unused-imports";
import globals from "globals";

const eslintConfig = [
  {
    ignores: [
      "**/node_modules/**",
      "dist/**",
      "build/**",
      "reports/**",
      "coverage/**",
      "ref-core/**",
    ],
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: true,
      },
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": typescriptEslint,
      prettier: prettierPlugin,
      jsdoc: jsdocPlugin,
      n: nodePlugin,
      perfectionist,
      "unused-imports": unusedImports,
      import: importPlugin,
    },
    rules: {
      ...typescriptEslint.configs.recommended.rules,
      ...prettierConfig.rules,
      "import/no-anonymous-default-export": [
        "error",
        {
          allowArray: false,
          allowArrowFunction: false,
          allowAnonymousClass: false,
          allowAnonymousFunction: false,
          allowCallExpression: false,
          allowLiteral: false,
          allowObject: false,
        },
      ],
      "prettier/prettier": "error",
      "prefer-arrow-callback": ["error", { allowNamedFunctions: false }],
      "func-style": ["error", "expression"],
      "@typescript-eslint/explicit-function-return-type": [
        "error",
        {
          allowExpressions: false,
          allowTypedFunctionExpressions: false,
          allowHigherOrderFunctions: false,
        },
      ],
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/explicit-member-accessibility": [
        "error",
        {
          accessibility: "explicit",
        },
      ],
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          ignoreRestSiblings: true,
          argsIgnorePattern: "^_",
        },
      ],
      "n/prefer-node-protocol": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["..**"],
              message:
                "Relative imports are not allowed. Please use the '@/' alias instead.",
            },
            {
              group: ["@/**/_*"],
              message:
                "Private files (_-prefixed) must not be imported via @/ alias. Use the barrel file instead.",
            },
          ],
        },
      ],
      "jsdoc/require-jsdoc": [
        "error",
        {
          publicOnly: false,
          require: {
            ArrowFunctionExpression: true,
            FunctionDeclaration: true,
            FunctionExpression: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ClassExpression: true,
          },
        },
      ],
      "jsdoc/require-description": ["error", { descriptionStyle: "any" }],
      "jsdoc/require-param": "error",
      "jsdoc/require-param-type": "error",
      "jsdoc/require-param-description": "error",
      "jsdoc/require-returns": "error",
      "jsdoc/require-returns-type": "error",
      "jsdoc/require-returns-description": "error",
      "jsdoc/require-description-complete-sentence": [
        "error",
        {
          tags: ["description", "summary"],
        },
      ],
      "jsdoc/check-tag-names": [
        "error",
        {
          definedTags: ["internal"],
        },
      ],
      "perfectionist/sort-imports": [
        "error",
        {
          type: "alphabetical",
          order: "asc",
          newlinesBetween: 1,
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling", "index"],
          ],
        },
      ],
    },
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },
    plugins: {
      prettier: prettierPlugin,
      jsdoc: jsdocPlugin,
      n: nodePlugin,
      perfectionist,
      "unused-imports": unusedImports,
      import: importPlugin,
    },
    rules: {
      ...jsPlugin.configs.recommended.rules,
      ...prettierConfig.rules,
      "import/no-anonymous-default-export": [
        "error",
        {
          allowArray: false,
          allowArrowFunction: false,
          allowAnonymousClass: false,
          allowAnonymousFunction: false,
          allowCallExpression: false,
          allowLiteral: false,
          allowObject: false,
        },
      ],
      "prettier/prettier": "error",
      "prefer-arrow-callback": ["error", { allowNamedFunctions: false }],
      "func-style": ["error", "declaration", { allowArrowFunctions: false }],
      "no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        {
          vars: "all",
          args: "after-used",
          ignoreRestSiblings: true,
          argsIgnorePattern: "^_",
        },
      ],
      "n/prefer-node-protocol": "error",
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["..**"],
              message:
                "Relative imports are not allowed. Please use the '@/' alias instead.",
            },
            {
              group: ["@/**/_*"],
              message:
                "Private files (_-prefixed) must not be imported via @/ alias. Use the barrel file instead.",
            },
          ],
        },
      ],
      "jsdoc/require-jsdoc": [
        "error",
        {
          publicOnly: false,
          require: {
            ArrowFunctionExpression: true,
            FunctionDeclaration: true,
            FunctionExpression: true,
            MethodDefinition: true,
            ClassDeclaration: true,
            ClassExpression: true,
          },
        },
      ],
      "jsdoc/require-description": ["error", { descriptionStyle: "any" }],
      "jsdoc/require-returns": "error",
      "jsdoc/require-param": "error",
      "jsdoc/require-param-description": "error",
      "jsdoc/require-returns-type": "error",
      "jsdoc/require-param-type": "error",
      "jsdoc/require-description-complete-sentence": [
        "error",
        {
          tags: ["description", "summary"],
        },
      ],
      "jsdoc/check-tag-names": [
        "error",
        {
          definedTags: ["internal"],
        },
      ],
      "perfectionist/sort-imports": [
        "error",
        {
          type: "alphabetical",
          order: "asc",
          newlinesBetween: 1,
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling", "index"],
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
