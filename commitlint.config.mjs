const commitlintConfig = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    "scope-enum": [
      2,
      "always",
      [
        "repo",
        "ci",
        "docs",
        "assets",
        "config",
        "deps",
        "server",
        "db",
        "security",
        "api",
        "ui",
        "i18n",
        "work",
        "notes",
        "admin",
        "seo",
        "tests",
        "release",
      ],
    ],
    "subject-case": [2, "never", ["upper-case", "pascal-case", "start-case"]],
  },
};

export default commitlintConfig;
