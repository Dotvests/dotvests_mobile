// Learn more https://docs.expo.io/guides/customizing-metro
/**
 * @type {import('expo/metro-config').MetroConfig}
 */
const { getDefaultConfig } = require('expo/metro-config')
const { withTamagui } = require('@tamagui/metro-plugin')
const path = require('path')

const config = getDefaultConfig(__dirname, {
  // [Web-only]: Enables CSS support in Metro.
  isCSSEnabled: true,
  projectRoot: __dirname,
})

config.resolver.sourceExts.push('mjs')
config.resolver.assetExts.push('jpg', 'jpeg', 'png', 'gif', 'ttf', 'otf', 'webp')

// Add path alias support for @/ imports
config.resolver.extraNodeModules = new Proxy(
  {},
  {
    get: (target, name) => {
      if (name === '@') {
        return path.join(__dirname)
      }
      return path.join(__dirname, `node_modules/${name}`)
    },
  }
)

module.exports = withTamagui(config, {
  components: ['tamagui'],
  config: './tamagui.config.ts',
  outputCSS: './tamagui-web.css',
})
