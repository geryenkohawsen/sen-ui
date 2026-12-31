import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

let highlighter: ReturnType<typeof createHighlighterCore> | undefined

// Created on first use, so apps that never render SenCode do not load Shiki.
export const getHighlighter = () =>
  (highlighter ??= createHighlighterCore({
    themes: [
      import('shiki/themes/catppuccin-macchiato.mjs'),
      import('shiki/themes/dark-plus.mjs'),
      import('shiki/themes/one-dark-pro.mjs'),
      import('shiki/themes/monokai.mjs'),
    ],
    langs: [
      import('shiki/langs/tsx.mjs'),
      import('shiki/langs/typescript.mjs'),
      import('shiki/langs/jsx.mjs'),
      import('shiki/langs/javascript.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
  }))
