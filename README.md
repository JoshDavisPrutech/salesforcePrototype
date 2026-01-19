# Salesforce Prototype Builder

A React-based prototyping tool for building Salesforce Lightning-style applications. This tool allows you to rapidly create and iterate on Salesforce UI prototypes using JSON configuration files, without needing a Salesforce org.

## Features

- **Lightning Design System (SLDS)** - Full SLDS styling and components
- **JSON-driven configuration** - Define objects, pages, and data in JSON files
- **Record Pages** - Two-column layouts with tabs, field sections, and related lists
- **List Views** - Sortable, filterable data tables
- **Activity Timeline** - Track calls, emails, events, and tasks
- **Approval Process** - Visual approval workflows with history
- **Quick Actions** - Header action buttons with modal forms
- **Primitive Components** - 40+ reusable SLDS components

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
├── public/
│   ├── assets/              # SLDS icons and assets
│   └── prototypes/          # Prototype definitions
│       └── sales-app/
│           ├── app.json     # App configuration
│           ├── objects/     # Object definitions (Account, Contact, etc.)
│           ├── pages/       # Page layouts (record, list pages)
│           └── data/        # Mock data (records, activities, approvals)
├── src/
│   ├── components/
│   │   ├── primitives/      # Reusable SLDS components
│   │   ├── record-page/     # Record page components
│   │   ├── list-view/       # List view components
│   │   └── home-page/       # Home page components
│   ├── store/               # Zustand state management
│   ├── renderer/            # Page rendering logic
│   └── types/               # TypeScript type definitions
```

## Creating a Prototype

### 1. Define Objects

Create object definitions in `public/prototypes/{name}/objects/`:

```json
{
  "apiName": "Account",
  "label": "Account",
  "pluralLabel": "Accounts",
  "icon": "standard:account",
  "fields": [
    { "apiName": "Name", "label": "Account Name", "type": "text", "required": true },
    { "apiName": "Industry", "label": "Industry", "type": "picklist" }
  ]
}
```

### 2. Define Pages

Create page layouts in `public/prototypes/{name}/pages/`:

```json
{
  "type": "RecordPage",
  "object": "Account",
  "layout": "TwoColumn",
  "header": {
    "type": "RecordHeader",
    "showHighlights": true,
    "highlightFields": ["Industry", "Phone"]
  },
  "leftRegions": [
    {
      "type": "Tabs",
      "tabs": [
        {
          "label": "Details",
          "sections": [
            { "label": "Account Info", "columns": 2, "fields": ["Name", "Industry"] }
          ]
        }
      ]
    }
  ],
  "rightRegions": [
    { "type": "ActivityTimeline", "title": "Activity" }
  ]
}
```

### 3. Add Mock Data

Create data files in `public/prototypes/{name}/data/`:

```json
{
  "records": [
    { "Id": "001xx000001", "Name": "Acme Corp", "Industry": "Technology" }
  ]
}
```

## Available Components

### Page Regions
- `Tabs` - Tabbed content sections
- `RelatedList` - Child record lists
- `ActivityTimeline` - Activity history
- `QuickActions` - Action buttons (rendered in header)

### Tab Components
- `FieldSection` - Field grid (1-2 columns)
- `RelatedList` - Related records
- `ApprovalProcess` - Approval workflow

### Primitives
Button, Icon, Input, Card, Badge, Avatar, Modal, Checkbox, RadioGroup, Select, Textarea, Datepicker, Timepicker, Combobox, Spinner, ProgressBar, ProgressRing, Tabs, Accordion, Tree, Menu, Toast, Tooltip, and more.

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Zustand** - State management
- **React Router** - Navigation
- **SLDS** - Salesforce Lightning Design System
