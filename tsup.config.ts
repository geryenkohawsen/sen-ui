import { defineConfig, type Options } from 'tsup'

const shared: Options = {
  target: 'es2022',
  format: ['esm'],
  sourcemap: true,
  minify: true,
  external: ['react', 'react-dom', 'next'], // peer deps
}

export default defineConfig([
  {
    ...shared,
    entry: ['./src/index.ts'],
    dts: true,
    splitting: true, // Shiki stays in its own chunks, loaded only by SenCode.
    esbuildPlugins: [
      {
        name: 'client-components',
        setup(build) {
          build.onResolve(
            { filter: /^\.\/(SenHeader|SenCodeCopyButton)$/ },
            ({ path }) => ({ path: `${path}.js`, external: true })
          )
        },
      },
    ],
  },
  {
    // 'use client' covers a whole file, so these are built on their own and the rest works in Server Components.
    ...shared,
    entry: {
      SenHeader: './src/components/SenHeader/SenHeader.tsx',
      SenCodeCopyButton: './src/components/SenCode/SenCodeCopyButton.tsx',
    },
  },
])
