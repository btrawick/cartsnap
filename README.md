# CartSnap

An Android-friendly installable shopping calculator. Take a photo of a shelf tag, review the recognized price, choose GST, and keep a live running total.

## Features
- Camera/photo picker with on-device Tesseract OCR (no uploaded images)
- Editable recognized product and price (tag recognition is best-effort)
- Alberta 5% GST switch per item (0% for zero-rated groceries)
- Live total, quantities, removal, and new shopping trip
- Cart automatically saved in this browser's local storage
- Installable PWA with a cached app shell

## Run

```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Visit https://vercel.com/new and import `btrawick/cartsnap`.
2. Vercel should detect Vite. If needed, set Build Command `npm run build`, Output Directory `dist`.
3. Deploy. Open the HTTPS site in Chrome on Android and choose **Add to Home screen** / **Install app** from the Chrome menu.

### Important behavior
- Tesseract uses downloadable OCR language/engine files. The first scan requires a connection; after the resources are cached, scans may work offline depending on browser cache. The regular app shell and saved cart can work offline once cached.
- OCR may misread prices, unit prices, loyalty prices, or discounts. Verify the result before adding; CartSnap does not determine the correct retail offer.
- GST is set to 5% by default, but most basic groceries are zero-rated. Change the switch for each item. This is an estimate and may differ from checkout, including line-by-line rounding.
- No backend, account, sync, or photo uploading. Cart data is local to the current browser; clearing site data erases it.
- The app does not know which products are taxable from photographs; tax classification is manual.
