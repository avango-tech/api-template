module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  transform: {
    "^.+\\.ts$": "ts-jest",
    "^.+\\.js$": "ts-jest",
  },
  moduleFileExtensions: ["ts", "js"],
  testMatch: ["**/test/*.test.ts", "**/test/**/*.test.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/.aws-sam/"],
  verbose: true,
};
