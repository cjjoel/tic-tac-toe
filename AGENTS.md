## Development

When starting the dev server, build the WASM first, then use background mode:

```
npm run build:wasm
astro dev --background
```

The WASM is not rebuilt while the dev server runs. After changing the Rust code in `computer-move-wasm/`, run `npm run build:wasm` again.

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

### Linting and formatting

- `npm run lint` checks for code issues with ESLint.
- `npm run format:check` checks formatting without editing files.
- `npm run format` applies ESLint autofixes, then formats files with Prettier.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
