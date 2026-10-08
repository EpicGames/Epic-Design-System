const edsPath = `dist/`;

// Shared Style Dictionary platform set: emits js, esm, d.ts, css, scoped css,
// and nested json into `buildPath`. `scopedSelector` is the class the scoped
// CSS variables are nested under.
const makePlatforms = (buildPath, scopedSelector) => ({
  js: {
    transformGroup: "custom/json",
    buildPath,
    files: [{ destination: "tokens.js", format: "jsObject" }],
  },
  jsEsm: {
    transformGroup: "custom/json",
    buildPath,
    files: [{ destination: "tokens.mjs", format: "jsObjectEsm" }],
  },
  ts: {
    transformGroup: "custom/json",
    buildPath,
    files: [{ destination: "tokens.d.ts", format: "tsTypes" }],
  },
  css: {
    transformGroup: `css`,
    buildPath,
    files: [{ destination: `tokens.css`, format: `css/variables` }],
  },
  cssScoped: {
    transformGroup: `css`,
    buildPath,
    files: [
      {
        destination: `tokens.scoped.css`,
        format: `css/scoped-variables`,
        options: { selector: scopedSelector },
      },
    ],
  },
  // The built-in `scss` transform group is element-for-element identical to the
  // `css` one above, so the custom property names the map references are the
  // same ones `tokens.css` declares.
  scss: {
    transformGroup: `scss`,
    buildPath,
    files: [
      {
        destination: `tokens.scss`,
        format: `scss/map-deep-with-variables`,
      },
    ],
  },
  json: {
    transformGroup: `custom/json`,
    buildPath,
    files: [{ destination: `tokens.json`, format: `json/nested` }],
  },
});

const getEDSConfig = density => ({
  source: [
    `properties/semantic/${density}-density/*.eds.json`,
    `properties/color/gradient.json`,
    `properties/color/material.json`,
    `properties/color/neutral.json`,
    `properties/color/palette.json`,
    `properties/color/transparent.json`,
    `properties/size/font.eds.json`,
    `properties/size/letterSpacing.json`,
    `properties/size/lineHeight.json`,
    `properties/size/dimension.json`,
    `properties/size/border.json`,
    `properties/size/borderWidth.eds.json`,
    `properties/animation.json`,
    `properties/opacity.json`,
    `properties/shadow.json`,
    `properties/effect/material.json`,
    `properties/font/family.json`,
    `properties/font/weight.json`,
  ],
  platforms: {
    js: {
      transformGroup: "custom/json",
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: "tokens.js",
          format: "jsObject",
        },
      ],
    },
    jsEsm: {
      transformGroup: "custom/json",
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: "tokens.mjs",
          format: "jsObjectEsm",
        },
      ],
    },
    ts: {
      transformGroup: "custom/json",
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: "tokens.d.ts",
          format: "tsTypes",
        },
      ],
    },
    css: {
      transformGroup: `css`,
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: `tokens.css`,
          format: `css/variables`,
        },
      ],
    },
    cssScoped: {
      transformGroup: `css`,
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: `tokens.scoped.css`,
          format: `css/scoped-variables`,
          options: {
            selector: `.eds-${density}-density-theme`,
          },
        },
      ],
    },
    scss: {
      transformGroup: `scss`,
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: `tokens.scss`,
          format: `scss/map-deep-with-variables`,
        },
      ],
    },
    json: {
      transformGroup: `custom/json`,
      buildPath: `${edsPath}${density}-density/`,
      files: [
        {
          destination: `tokens.json`,
          format: `json/nested`,
        },
      ],
    },
  },
});

const lowDensity = getEDSConfig("low");
const highDensity = getEDSConfig("high");

export default {
  configs: {
    lowDensity,
    highDensity,
  },
  paths: {
    edsPath,
  },
};
