import base from "@repo/eslint-config/base";
import { formatting } from "@repo/eslint-config/policy";

import reactHooks from "eslint-plugin-react-hooks";

export default [
  ...base,
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
    },
  },
  formatting,
];
