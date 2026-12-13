# Crave Burgers

Demo website for Crave Burgers, a burger restaurant in Dearborn, MI. The site shows the menu, shop photos, hours, and location, and links out to Toast for ordering and to the shop’s Instagram.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Deploy to Cloudflare Workers

Log in once:

```sh
npx wrangler login
```

Then build and deploy the prebuilt output:

```sh
npm run build
npx nitro deploy --prebuilt
```
