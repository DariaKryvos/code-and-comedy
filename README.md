# Production release

The site is hosted on Azure. Deploy changes to production with the following procedure:

- After you have implemented a new feature it should first be merged to master branch.
- Check that everything on site seems to be in order and working
- After you are sure everything works merge main to production. (Don't delete main branch!)
- If merging locally push Production branch to GitHub with command: git push
- You can then see the workflow running in GitHub repo's actions: https://github.com/Ordina-Group/Code-And-Comedy/actions
- After pipeline is finished running it should be available at (current url) https://code-comedy.azurewebsites.net/

Azure dashboard can be accessed here:
https://portal.azure.com/#@ordinanlosd.onmicrosoft.com/resource/subscriptions/e9a05a42-8f07-4811-b61b-e0dd1c90e571/resourceGroups/jsroots-code-comedy/overview

# Google maps api

- For the Google Maps api a valid api key is needed in the .env file.

if you don't have access contact Michael Awad or Ricky van Rijn.

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
