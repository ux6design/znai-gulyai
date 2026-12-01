const { defineConfig, globalIgnores } = require("eslint/config");
const expo = require("eslint-config-expo/flat");

module.exports = defineConfig([
  globalIgnores([".expo/", ".maestro-output/", "ios/", "android/", "dist/"]),
  expo,
]);
