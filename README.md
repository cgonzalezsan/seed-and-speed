# SEED AND SPEED

- Production site: https://www.seedandspeed.com
- CMS: https://seedandspeed.prismic.io
- Deployments: https://vercel.com/info-seedandspeed-s-team/app-seed-and-speed

## Tech Stack

React, Next.js, Prismic, Tailwind, Framer Motion, Google Analytics

## Setup

1. Use `nvm` to select a version of Node.js that works for this project: `nvm use 20`
1. Install dependencies: `npm install`
1. Run: `npm run dev`

## Styling (IMPORTANT)

- The app uses Tailwind for styling.
- Custom Tailwind classes are defined inside`styles/` folder. Familiarize yourself with the CSS files inside that folder.
- In addition to individual components styles.ts files, components are globally styled via `config/components.tsx` file. Make sure to familiarize yourself with this file.
- All components have a custom-built mechanism for merging and overriding styles. Check `withConfigure()` function and make sure to learn how it is being used in the code base.

## Code Generator

This app uses `hygen` for scaffolding new components. This ensures consistent naming conventions and it saves development time. There are three generators:

### Create new slice:
Scaffold a new slice using `withConfigure` functionality
`hygen prismic-slice new`
### Create new document:
Scaffold a new document using `withConfigure` functionality
`hygen prismic-document new`
### Create new element:
Scaffold a new element using `withConfigure` functionality
`hygen prismic-element new`
