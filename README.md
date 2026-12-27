# Digital Edge Technologies

A new marketing site for Digital Edge Technologies, built from scratch.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
npm run check:render
```

`check:render` needs the site running on port 3001 (`npx next start -p 3001`) and checks that the page contains the main content.

## Notes

- The contact form is a front-end form. It shows a confirmation message; it does not send email yet.
- No logo image file was provided. The wordmark is typed in the brand colours: `digital` in near-black, `ed` in Digital Edge teal, and `technologies` beneath in spaced lettering.
