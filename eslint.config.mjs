import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

/** Non-interactive ESLint 9 flat config aligned with the installed Next.js 16 rules. */
const eslintConfig = [
  ...nextCoreWebVitals,
  {
    ignores: [".next/**", "out/**", "build/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
