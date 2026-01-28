# Bryntum Gantt Issue Reproduction

Minimal reproduction repository for Bryntum Gantt issues.

## Environment

- **@bryntum/gantt**: 7.0.1
- **@bryntum/gantt-react**: 7.0.1
- **React**: 18.2.0
- **TypeScript**: 5.0.4
- **Parcel**: 2.12.0

## Setup

```bash
# 1. Configure Bryntum registry authentication
# Add .npmrc with your Bryntum access token

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The app will be available at http://localhost:1234

## Project Structure

```
bryntum-gantt-repro/
├── package.json
├── tsconfig.json
├── index.html
├── README.md
└── src/
    ├── index.tsx              # Entry point
    ├── App.tsx                # Main app with project selector
    ├── BryntumGanttComponent.tsx  # Gantt component
    ├── mockData.ts            # Mock data for two projects
    ├── types.ts               # TypeScript types
    └── utils.ts               # Gantt configuration
```
