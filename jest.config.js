import { writeFileSync } from "node:fs";

// ----------------------------------------------
// Get current date time.
// ----------------------------------------------
const _now = new Date();

/**
 * Convert date or time number to 2-digit string.
 *
 * @param {number} n - Value of date or time.
 * @returns {string} Date time converted.
 */
function _pad(n) {
  return String(n).padStart(2, "0");
}

const _date = `${_now.getFullYear()}${_pad(_now.getMonth() + 1)}${_pad(_now.getDate())}`;
const _time = `${_pad(_now.getHours())}${_pad(_now.getMinutes())}${_pad(_now.getSeconds())}`;
const _ts = `${_date}_${_time}`;
const _runDir = `reports/${_ts}`;
writeFileSync(".allure-memory", _runDir);

// ----------------------------------------------
// Export for jest.
// ----------------------------------------------
/** @type {import("jest").Config} */
const jestConfig = {
  globalTeardown: "<rootDir>/allure-teardown.js",
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "allure-jest/node",
  roots: ["<rootDir>/src"],
  testMatch: [
    "**/__tests__/**/*.+(ts|tsx|js|jsx)",
    "**/?(*.)+(spec|test).+(ts|tsx|js|jsx)",
  ],
  transform: {
    "^.+\\.[tj]sx?$": [
      "ts-jest",
      {
        useESM: true,
        tsconfig: "tsconfig.json",
      },
    ],
  },
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json", "node"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageReporters: ["text"],
  coverageProvider: "v8",
  clearMocks: true,
  testEnvironmentOptions: {
    resultsDir: `${_runDir}/1_result`,
  },
  testTimeout: 3 * 60 * 60 * 1000,
  maxWorkers: 4,
  workerThreads: true,
};

export default jestConfig;
