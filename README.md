# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.


## Device profiles · portfolio build

Run `npm ci` then `npm run dev` on localhost with Node 24. Choose **Demo · Open profile** and create a profile. Check persistence by saving an entry, locking, then unlocking with the same name and password. Run `node --test tests/workspace.test.mjs` to check isolation and reloads.

Demo mode uses sample data and discards edits on reload. New profiles use password-encrypted browser storage, isolated from legacy sample keys. Existing legacy records are left untouched and are not imported. There is no remote account, email reset or cross-device sync. Clearing site storage removes the profiles. Keep one editing tab open at a time. Opened pages can access the unlocked data. Use sample information for portfolio presentations.
