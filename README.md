# Password Manager & Generator

A browser extension and companion web interface for generating strong passwords and managing saved login credentials.

## Features

- Generate customizable passwords.
- Configure password length and character sets.
- View password-strength feedback.
- Copy generated passwords.
- Save and manage login credentials.
- Suggest saved credentials on supported login forms: when you focus a
  username or password field, saved logins for the site appear in a
  dropdown anchored **below the password field**.
- Generate a password from any password field: a permanent key button
  sits at the end **inside** the password input (always visible, even
  without focus, and glued to the field while scrolling). Click it to
  open the generator.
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
git clone https://github.com/amirhosseindh/password-manager-extension.git
cd password-manager-extension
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
| ![Password generator popup in dark theme](https://private-us-east-1.manuscdn.com/sessionFile/5t4XcpGcExvLlKgnly8IRQ/sandbox/P3Ns6ZtAw6vnalt0RSHMS1-images_1798289148743_na1fn_L2hvbWUvdWJ1bnR1L3Bhc3N3b3JkLW1hbmFnZXItZXh0ZW5zaW9uLWZpeGVkL2Fzc2V0cy9zY3JlZW5zaG90cy9wYXNzd29yZC1nZW5lcmF0b3ItcG9wdXAtZGFyaw.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXQ0WGNwR2NFeHZMbEtnbmx5OElSUS9zYW5kYm94L1AzTnM2WnRBdzZ2bmFsdDBSU0hNUzEtaW1hZ2VzXzE3OTgyODkxNDg3NDNfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwzQmhjM04zYjNKa0xXMWhibUZuWlhJdFpYaDBaVzV6YVc5dUxXWnBlR1ZrTDJGemMyVjBjeTl6WTNKbFpXNXphRzkwY3k5d1lYTnpkMjl5WkMxblpXNWxjbUYwYjNJdGNHOXdkWEF0WkdGeWF3LnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5OTk3MTIwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQCSqPezv5YNc~ZkStA76lF7RZkcrhRBIUDl5xw5fhnfQQIgYdS64LaxYYlu5hKAj-eLea9qZQyu8L1~LLuJr5xqps4_) | ![Password generator popup in light theme](https://private-us-east-1.manuscdn.com/sessionFile/5t4XcpGcExvLlKgnly8IRQ/sandbox/P3Ns6ZtAw6vnalt0RSHMS1-images_1798289148743_na1fn_L2hvbWUvdWJ1bnR1L3Bhc3N3b3JkLW1hbmFnZXItZXh0ZW5zaW9uLWZpeGVkL2Fzc2V0cy9zY3JlZW5zaG90cy9wYXNzd29yZC1nZW5lcmF0b3ItcG9wdXAtbGlnaHQ.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXQ0WGNwR2NFeHZMbEtnbmx5OElSUS9zYW5kYm94L1AzTnM2WnRBdzZ2bmFsdDBSU0hNUzEtaW1hZ2VzXzE3OTgyODkxNDg3NDNfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwzQmhjM04zYjNKa0xXMWhibUZuWlhJdFpYaDBaVzV6YVc5dUxXWnBlR1ZrTDJGemMyVjBjeTl6WTNKbFpXNXphRzkwY3k5d1lYTnpkMjl5WkMxblpXNWxjbUYwYjNJdGNHOXdkWEF0YkdsbmFIUS5wbmciLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTk5NzEyMDB9fX1dfQ__&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIEfeLrvWai0ZwofjPfbvWqOzVRV3GcyR5eSKSWPLesl-AiBqgt6NMCP5NIz9qc98opJY34uDcL~USbJlG0BEfcEnZA__) |

### Password field with generator button

Saved credentials are suggested directly on supported login forms, in a
dropdown below the password field. The generator is opened from the
permanent key button inside the password field:

![Password field with the key button to generate a strong password](https://private-us-east-1.manuscdn.com/sessionFile/5t4XcpGcExvLlKgnly8IRQ/sandbox/P3Ns6ZtAw6vnalt0RSHMS1-images_1798289148743_na1fn_L2hvbWUvdWJ1bnR1L3Bhc3N3b3JkLW1hbmFnZXItZXh0ZW5zaW9uLWZpeGVkL2Fzc2V0cy9zY3JlZW5zaG90cy9pbmxpbmUtcGFzc3dvcmQtc3VnZ2VzdGlvbg.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXQ0WGNwR2NFeHZMbEtnbmx5OElSUS9zYW5kYm94L1AzTnM2WnRBdzZ2bmFsdDBSU0hNUzEtaW1hZ2VzXzE3OTgyODkxNDg3NDNfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwzQmhjM04zYjNKa0xXMWhibUZuWlhJdFpYaDBaVzV6YVc5dUxXWnBlR1ZrTDJGemMyVjBjeTl6WTNKbFpXNXphRzkwY3k5cGJteHBibVV0Y0dGemMzZHZjbVF0YzNWbloyVnpkR2x2YmcucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk5OTcxMjAwfX19XX0_&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQCm4pNDDALfLV7gtAAJ2E8PXrtdksiH0sgpwtitvqyZhwIgH8sTRtIz8QO2F2x-jk~3XCWNOT431HscuUy-It0DyVo_)

### Save password prompt

After a successful sign-in, the extension offers to save the new credentials.

![Save password prompt](https://private-us-east-1.manuscdn.com/sessionFile/5t4XcpGcExvLlKgnly8IRQ/sandbox/P3Ns6ZtAw6vnalt0RSHMS1-images_1798289148743_na1fn_L2hvbWUvdWJ1bnR1L3Bhc3N3b3JkLW1hbmFnZXItZXh0ZW5zaW9uLWZpeGVkL2Fzc2V0cy9zY3JlZW5zaG90cy9zYXZlLXBhc3N3b3JkLXByb21wdA.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXQ0WGNwR2NFeHZMbEtnbmx5OElSUS9zYW5kYm94L1AzTnM2WnRBdzZ2bmFsdDBSU0hNUzEtaW1hZ2VzXzE3OTgyODkxNDg3NDNfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwzQmhjM04zYjNKa0xXMWhibUZuWlhJdFpYaDBaVzV6YVc5dUxXWnBlR1ZrTDJGemMyVjBjeTl6WTNKbFpXNXphRzkwY3k5ellYWmxMWEJoYzNOM2IzSmtMWEJ5YjIxd2RBLnBuZyIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5OTk3MTIwMH19fV19&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEQCIEXE8~Z9sd-6IeqrmYjOIcVEfxBYeGOosyIuoqxSJwrSAiBBQkeTZtGtbZbKbBkHEdm1r4btE07yMiU97dromC6aYw__)

### Saved passwords

Saved logins can be reviewed and managed from the extension.

![Saved passwords list](https://private-us-east-1.manuscdn.com/sessionFile/5t4XcpGcExvLlKgnly8IRQ/sandbox/P3Ns6ZtAw6vnalt0RSHMS1-images_1798289148743_na1fn_L2hvbWUvdWJ1bnR1L3Bhc3N3b3JkLW1hbmFnZXItZXh0ZW5zaW9uLWZpeGVkL2Fzc2V0cy9zY3JlZW5zaG90cy9zYXZlZC1wYXNzd29yZHM.png?Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvNXQ0WGNwR2NFeHZMbEtnbmx5OElSUS9zYW5kYm94L1AzTnM2WnRBdzZ2bmFsdDBSU0hNUzEtaW1hZ2VzXzE3OTgyODkxNDg3NDNfbmExZm5fTDJodmJXVXZkV0oxYm5SMUwzQmhjM04zYjNKa0xXMWhibUZuWlhJdFpYaDBaVzV6YVc5dUxXWnBlR1ZrTDJGemMyVjBjeTl6WTNKbFpXNXphRzkwY3k5ellYWmxaQzF3WVhOemQyOXlaSE0ucG5nIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk5OTcxMjAwfX19XX0_&Key-Pair-Id=K2QY5QTL8JSY6C&Signature=MEUCIQD03k2~Dk-bn5N-jzC5f6gryzYVepln8BJQorVpR3qgtAIgUjc4RTla57IjB5WjA1cGuXlbkAL03y7HjMBp3AaqSGg_)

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

Pushing a Git tag that starts with `v` (for example, `v0.2.0`) triggers GitHub Actions.
The workflow type-checks the code, installs dependencies, builds the extension with
Plasmo, packages the production output as a versioned ZIP, and attaches it to a
GitHub Release with auto-generated notes.

To publish a release:

```bash
# 1. bump "version" in package.json (keep it in sync with the tag)
# 2. commit the changes
git add -A
git commit -m "release: v0.2.0"
git push

# 3. tag and push — this triggers the release workflow
git tag v0.2.0
git push origin v0.2.0
```

## Contributing

Bug reports, suggestions, and pull requests are welcome. Please describe the change and include reproduction steps for bug reports.

## Changelog

### v0.2.0

- Saved-login suggestions now appear below the password field.
- The "Generate a strong password" item was removed from the suggestions menu.
- Added a permanent key button inside password fields to open the generator.
- The key button stays glued to its field while scrolling.

### v0.1.0

- Initial release: password generator, saved credentials, save prompt.

## License

No license has been specified yet. Until a license is added to this repository, do not assume that the source code is available for reuse, modification, or redistribution.
