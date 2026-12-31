# Sen UI

Free, open-source React components styled with Tailwind CSS. See every component and example at [sen-ui.com](https://www.sen-ui.com/components).

## Install

```bash
npm install @geryenkohawsen/sen-ui
```

Import the stylesheet once in your root layout:

```tsx
import '@geryenkohawsen/sen-ui/sen-ui.css'
```

Then use a component:

```tsx
import { SenButton } from '@geryenkohawsen/sen-ui'

export default function Page() {
  return <SenButton>Save changes</SenButton>
}
```

It needs React 19 and Next.js 15 or 16. TypeScript types are included.

## Copy instead of installing

Every example on [sen-ui.com](https://www.sen-ui.com/components) has a “Copy code” button. It copies one complete file that you can paste into a project with Tailwind CSS.

## Components

Button, Checkbox, Code, Header, Icon, Radio, Spinner, Table, and Typography classes.

## Development

Use Node.js 20.19+, 22.13+, or 24+.

```bash
npm install
npm run dev
```

`npm run lint` checks the code and `npm run bundle` builds the npm package.

## License

[MIT](LICENSE)
