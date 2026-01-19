# Claude Code Instructions for Salesforce Prototype Builder

This document provides guidance for AI assistants working on this Salesforce prototyping project.

## Project Overview

This is a React/TypeScript application that simulates Salesforce Lightning Experience. It uses JSON configuration files to define the UI, making it easy to prototype Salesforce apps without an actual org.

## Key Architecture Concepts

### 1. Configuration-Driven UI

The app renders pages based on JSON files in `public/prototypes/{prototype-name}/`:
- `app.json` - App name, tabs, navigation
- `objects/*.json` - Object metadata (fields, types, labels)
- `pages/*.json` - Page layouts (record pages, list pages)
- `data/*.json` - Mock records and related data

### 2. Type System

All types are in `src/types/`:
- `page.ts` - Page configuration types (RecordPageDefinition, TabConfig, etc.)
- `object.ts` - Object/field definitions
- `app.ts` - App configuration

When adding new features, always update the types first.

### 3. Component Hierarchy

```
PageRenderer (src/renderer/)
  └── RecordPage / ListView / HomePage
        └── RecordHeader (with QuickActions)
        └── RecordTabs
              └── FieldSection
              └── RelatedList
              └── ApprovalProcess
        └── ActivityTimeline (in right column)
```

### 4. State Management

Uses Zustand store (`src/store/prototypeStore.ts`):
- Loads prototype JSON files on app init
- Provides getters: `getObject()`, `getRecord()`, `getApproval()`, `getActivities()`
- Add new data types by: (1) adding state property, (2) loading in `loadPrototype()`, (3) adding getter

## Common Tasks

### Adding a New Component Type

1. Define the config type in `src/types/page.ts`:
```typescript
export interface MyComponentConfig {
  type: 'MyComponent'
  someOption?: boolean
}
```

2. Create the component in `src/components/primitives/` or `src/components/record-page/`

3. Export from the appropriate `index.ts`

4. Add rendering logic in `RecordPage.tsx` (for regions) or `RecordTabs.tsx` (for tab components)

5. Update page JSON to use the new component

### Adding a New Data Source

1. Create JSON file in `public/prototypes/sales-app/data/`

2. Add type to `src/types/` if needed

3. Update `prototypeStore.ts`:
   - Add state property
   - Load in `loadPrototype()`
   - Add getter function

4. Pass data through component chain (PageRenderer → RecordPage → child components)

### Modifying Page Layouts

Edit `public/prototypes/sales-app/pages/{object}-record.json`:

- `leftRegions` - Main content (2/3 width), typically Tabs with sections
- `rightRegions` - Sidebar (1/3 width), typically ActivityTimeline
- `header` - RecordHeader configuration with highlight fields

### Adding Fields to Objects

Edit `public/prototypes/sales-app/objects/{Object}.json`:

```json
{
  "fields": [
    { "apiName": "FieldName", "label": "Field Label", "type": "text" }
  ]
}
```

Field types: `text`, `email`, `phone`, `url`, `currency`, `percent`, `number`, `date`, `datetime`, `picklist`, `multipicklist`, `lookup`, `textarea`, `boolean`

## SLDS Styling Guidelines

- Use SLDS utility classes: `slds-p-around_medium`, `slds-m-top_small`, `slds-grid`, etc.
- Icons are in `/assets/icons/{category}-sprite/svg/symbols.svg#{icon-name}`
- Icon categories: `standard`, `utility`, `action`, `custom`, `doctype`
- Use the `Icon` primitive component for consistent icon rendering

## File Naming Conventions

- Components: PascalCase (`RecordPage.tsx`, `ActivityTimeline.tsx`)
- JSON configs: kebab-case (`account-record.json`, `contact-list.json`)
- Type files: camelCase (`page.ts`, `object.ts`)

## Testing Changes

After making changes:
1. Run `npm run build` to check for TypeScript errors
2. Run `npm run dev` to test in browser
3. Navigate to an Account record to see most features (timeline, approvals, related lists)

## Important Files to Know

| File | Purpose |
|------|---------|
| `src/store/prototypeStore.ts` | Central state, data loading |
| `src/renderer/PageRenderer.tsx` | Route → component mapping |
| `src/components/record-page/RecordPage.tsx` | Record page layout logic |
| `src/components/record-page/RecordTabs.tsx` | Tab content rendering |
| `src/types/page.ts` | Page/component config types |
| `public/prototypes/sales-app/pages/account-record.json` | Main demo page config |

## Gotchas

- Field sections max out at 2 columns (enforced in FieldSection.tsx)
- QuickActions are extracted from regions and rendered in the header
- The `as unknown as Type` pattern is used for type narrowing from generic ComponentConfig
- ActivityTimeline expects items with `type: 'call' | 'email' | 'event' | 'task'`
- Approval data is keyed by record ID in the JSON file
