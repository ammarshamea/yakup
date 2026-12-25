export default {
  multipass: true,
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          cleanupIds: false,
          mergePaths: false,
          collapseGroups: false,
          convertPathData: {
            floatPrecision: 1,
          },
          removeUnknownsAndDefaults: {
            keepRoleAttr: true,
          },
        },
      },
    },
  ],
};
