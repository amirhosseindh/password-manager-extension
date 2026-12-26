# Password Manager & Generator

A browser extension and companion web interface for generating strong passwords and managing saved login credentials.

## Features

- Generate customizable passwords.
- Configure password length and character sets.
- View password-strength feedback.
- Copy generated passwords.
- Save and manage login credentials.
- Suggest saved credentials on supported login forms.
- Offer password generation from password fields.
- Light and dark appearance options.

## Tech Stack

- Plasmo
- Next.js
- React
- TypeScript
- Material UI

## Project Structure

The repository contains both the companion web application and the browser-extension source.

- `src/app/` — Next.js application routes and layout.
- `src/components/` — shared application and password-management components.
- `src/contents/` — content-script functionality.
- `src/lib/` — supporting utilities and credential database logic.
- `src/background.ts` — extension background functionality.
- `src/popup.tsx` — extension popup entry point.
- `src/options.tsx` — extension options entry point.
- `assets/` — extension and README assets.

## Requirements

- Node.js (use a current LTS release)
- npm

## Setup

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

Install dependencies:

```bash
npm install
```

## Run the Web Application

Start the Next.js development server:

```bash
npm run dev
```

Create a production build of the web application:

```bash
npm run build
```

## Run the Browser Extension

Start the Plasmo development build:

```bash
npm run extension:dev
```

Create a production extension build:

```bash
npm run extension:build
```

Follow the Plasmo output and your target browser's extension-loading instructions to load the generated build. Browser compatibility depends on the APIs used by the extension and the target browser; verify the build in each browser you intend to support.

## Screenshots

### Password generator

| Dark theme | Light theme |
| :---: | :---: |
| ![Password generator popup in dark theme](assets/screenshots/password-generator-popup-dark.png) | ![Password generator popup in light theme](assets/screenshots/password-generator-popup-light.png) |

### Inline credential suggestion

Saved credentials are suggested directly on supported login forms.

![Inline password suggestion on a login form](assets/screenshots/inline-password-suggestion.png)

### Save password prompt

After a successful sign-in, the extension offers to save the new credentials.

![Save password prompt](assets/screenshots/save-password-prompt.png)

### Saved passwords

Saved logins can be reviewed and managed from the extension.

![Saved passwords list](assets/screenshots/saved-passwords.png)

## Security & Privacy

- Do not commit real passwords, API keys, tokens, or other secrets.
- Review the credential-storage implementation before using the extension with real accounts.
- Keep dependencies updated and review dependency advisories.
- Treat saved credentials as sensitive data and use the extension only in environments you trust.

## Download & Install

### Download

When a version is published, open the repository's **Releases** page and download
`password-manager-extension-chromium.zip` from the latest release.

### Install in Chrome, Edge, or another Chromium-based browser

1. Extract the downloaded ZIP file into a folder.
2. Open the browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the extracted folder (the folder containing `manifest.json`).

Keep that folder in place while the extension is installed. To update, download and
extract the new release, then use **Reload** on the extension or remove the old
version and load the new folder.

The automated release currently creates a Chromium Manifest V3 build. Firefox and
Safari builds require separate target builds and compatibility testing before they
can be advertised as supported.

## Automated Releases

Pushing a Git tag that starts with `v` (for example, `v0.1.0`) triggers GitHub Actions.
The workflow installs dependencies, builds the extension with Plasmo, packages the
production output, and attaches the ZIP file to a GitHub Release.

## Contributing

Bug reports, suggestions, and pull requests are welcome. Please describe the change and include reproduction steps for bug reports.

## License

No license has been specified yet. Until a license is added to this repository, do not assume that the source code is available for reuse, modification, or redistribution.
