# Tamil 4 All Website

A modern, responsive website celebrating Tamil language, culture, history and travel for younger and new learners.

## Run locally

Open `index.html` directly in a browser. In VS Code, you can also use an extension such as Live Server for local preview and automatic reload.

## Project structure

- `index.html` — page structure and content
- `styles.css` — visual theme, layout and responsive styles
- `script.js` — mobile navigation, speech pronunciation and story controls
- `locales/en.js` — English i18n resource loaded by i18next
- `locales/ta.js` — Tamil i18n resource loaded by i18next

## Site features

- Tamil-inspired visual theme with an English/Tamil language switcher
- i18next for runtime internationalization
- English and Tamil dictionaries kept outside HTML in locale modules
- A `TAMIL4ALL_LOCALES` locale registry that supports additional languages
- Persistent language preference using browser local storage
- Responsive desktop and mobile layouts
- Learning, culture, family, travel and stories sections
- Tamil speech synthesis for sample words and phrases
- Theme-song link to the [Tamil 4 All YouTube channel](https://www.youtube.com/learntamil)
- Accessible navigation and reduced-motion support

## Recent update

- Created the complete responsive Tamil 4 All landing page
- Added English and Tamil translations across navigation, content, image alternatives and controls
- Added a future-ready localization structure with stable `data-i18n` keys
- Updated page title, metadata and browser language based on the selected language
- Added learning, culture, family, travel and stories content
- Added Tamil speech-pronunciation interaction and mobile navigation
- Linked the experience to the [Learn Tamil YouTube theme-song channel](https://www.youtube.com/learntamil)
- Fixed the mobile eyebrow selector to prevent decorative rules from overlapping hero headings
- Reduced mobile hero typography and stacked hero actions for both English and Tamil
- Added horizontal overflow containment across the full responsive layout