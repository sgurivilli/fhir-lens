<p align="center"><img src="screenshots/icon.png" width="96" alt="FHIR Lens app icon"></p>
<h1 align="center">FHIR Lens</h1>
<p align="center"><b>See the patient story inside any FHIR R4 bundle.</b><br>An iPhone app by Swaroop (<a href="https://github.com/sgurivilli">@sgurivilli</a>)</p>

<p align="center"><img src="screenshots/screen-1.jpg" width="200" alt="FHIR Lens screen 1"> <img src="screenshots/screen-2.jpg" width="200" alt="FHIR Lens screen 2"> <img src="screenshots/screen-3.jpg" width="200" alt="FHIR Lens screen 3"> <img src="screenshots/screen-4.jpg" width="200" alt="FHIR Lens screen 4"> <img src="screenshots/screen-5.jpg" width="200" alt="FHIR Lens screen 5"> <img src="screenshots/screen-6-dark.jpg" width="200" alt="FHIR Lens screen 6"></p>

## About

FHIR Lens makes healthcare data readable. Open a FHIR R4 Bundle from Files, paste JSON, or explore the built-in synthetic patient, and see the person behind the resources.

The Patient tab sums up demographics, allergies, active problems, medications and the latest results. The Timeline tab puts every visit, diagnosis, prescription, vaccine and lab in date order, grouped by year and filterable by type. The Trends tab charts every repeated measurement, such as A1c, weight or blood pressure, and shows how far it has moved. The Bundle tab lists every resource, lets you search any field, opens each one as a collapsible JSON tree with tappable references, and flags references that point to resources missing from the bundle.

Everything runs on your device. Nothing is uploaded.

## Features

- Patient summary: allergies, problems, medications, latest results
- Clinical timeline grouped by year with type filters
- Trend charts for every repeated lab or vital
- Resource browser with full-text search and a JSON tree
- Reference validation that flags broken links
- Copy a Markdown summary
- Live 3D DNA helix on the home screen

## Try it

- **In a browser:** open `index.html`, or visit https://sgurivilli.github.io/fhir-lens/ once GitHub Pages is turned on.
- **On your iPhone:** you need a Mac with Xcode 15 or later and Node 20 or later.

```bash
git clone https://github.com/sgurivilli/fhir-lens.git
cd fhir-lens
npm install
npm run ios
```

In Xcode, select the **App** target, open **Signing & Capabilities**, choose your Apple ID as the team, pick your iPhone or a simulator and press **Run**.

## How it's built

- One self-contained `index.html`: plain HTML, CSS and JavaScript with iPhone-style navigation, including a tab bar, large titles, swipe-down sheets and swipe-back.
- The 3D home-screen model is built from Three.js primitives. The iOS build bundles Three.js so it works offline.
- Capacitor 7 with Swift Package Manager, plus the Haptics, Status Bar and Splash Screen plugins.
- The app icon and launch screen are generated and live in `ios/App/App/Assets.xcassets`.
- All data is stored on the device. There are no accounts and no tracking.

| | |
|---|---|
| Bundle ID | `com.sgurivilli.fhirlens` |
| Category keywords | FHIR, HL7, healthcare, interoperability, EHR, clinical data, JSON viewer |
| App Store listing text | [APP_STORE.md](APP_STORE.md) |

## License

MIT © Swaroop
