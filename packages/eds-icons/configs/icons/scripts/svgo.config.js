export default {
  multipass: true,
  js2svg: {
    indent: 2,
    pretty: true,
  },
  plugins: [
    {
      name: "removeAttrs",
      params: { attrs: ["*:color", "*:fill", ":stroke"] },
    },
    { name: "removeDimensions", active: true },
    { name: "removeScriptElement", active: true },
    { name: "removeStyleElement", active: true },
    { name: "removeTitle", active: true },
    { name: "removeViewBox", active: false },
    {
      name: "sortAttrs",
      params: {
        xmlnsOrder: "alphabetical",
      },
      active: true,
    },
  ],
};
