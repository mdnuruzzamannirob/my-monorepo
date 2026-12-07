import prettier from "eslint-config-prettier/flat";

export const policy = {
  rules: {
    eqeqeq: ["error", "always"],
    "no-debugger": "error",
  },
};

export const formatting = prettier;
