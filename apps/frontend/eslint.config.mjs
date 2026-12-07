import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

import { formatting, policy } from "@repo/eslint-config/policy";

const config = [
  ...nextVitals,
  ...nextTs,
  policy,
  formatting,
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
];

export default config;
