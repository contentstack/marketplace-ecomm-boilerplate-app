module.exports = {
  // noSecretLogs runs on its own: npm run test:security
  testPathIgnorePatterns: ["/node_modules/", "noSecretLogs"],
  testEnvironment: "node",
  transform: { "^.+\\.ts$": "ts-jest" },
  testMatch: ["<rootDir>/tests/**/*.test.ts"],
  clearMocks: true,
  collectCoverageFrom: [
    "index.ts",
    "handler/**/*.ts",
    "constants/**/*.ts",
    "root_config/**/*.ts",
    // covered by npm run test:security
    "!utils/safeLog.ts",
  ],
  coverageDirectory: "coverage",
  coverageReporters: ["text-summary", "text"],
  // ratchet target 90 — MKT-19936
  coverageThreshold: { global: { lines: 98, branches: 79 } },
};
