module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    // The "nativewind/babel" plugin is no longer needed for NativeWind v4
  };
};
