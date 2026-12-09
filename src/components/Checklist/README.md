# Checklist

Reusable interactive checklist for MDX pages, adapted from [openmcp-project/docs#282](https://github.com/openmcp-project/docs/pull/282). Includes numbered checkboxes, a progress bar, and highlighted completed rows. Uses the site's theme in light and dark mode without additional dependencies.

## Usage

```mdx
import Checklist from '@site/src/components/Checklist';

<Checklist
  title="Before you contribute"
  items={[
    {
      id: 'tests',
      title: 'Run the tests',
      expandable: true,
      description: <>Run <code>npm run build</code> and fix any errors.</>,
    },
    {
      id: 'ready',
      title: 'Confirm you are ready for review',
    },
  ]}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `title` | string | Accessible checklist name and visible heading. Defaults to `Checklist`. |
| `items` | array | Checklist items in display order. |
| `items[].id` | string | Required unique, stable identifier within this checklist. |
| `items[].title` | React node | Required checkbox label. Use text or non-interactive formatting. |
| `items[].description` | React node | Optional supporting content, including links, code, or JSX. |
| `items[].expandable` | boolean | Defaults to `false`. Set to `true` for an initially collapsed “Instructions” disclosure. |

Each checklist has independent state and unique checkbox IDs. Items can be toggled with the checkbox or label, using a pointer or keyboard. Description links remain independently clickable.

Checks are personal reminders, not validation. State resets on unmount or reload; nothing is stored or sent to a server.
