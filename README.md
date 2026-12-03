# Hidden Secrets

A Joomla 6 system plugin that opens a Bootstrap modal containing the output of a Joomla module. The modal can be triggered by right-clicking a configured element or by entering the Konami code:

`↑ ↑ ↓ ↓ ← → ← → B A`

This is really just a bit of fun — a way to surprise site visitors with hidden panels, developer tools, contextual content or an Easter egg.

## Features

- Opens a Bootstrap modal from a configurable CSS selector
- Optionally suppresses the browser's normal context menu
- Displays the output of one or more Joomla modules from a configurable module position
- Supports the Konami code as an alternative trigger
- Configurable modal title, size, backdrop, keyboard behaviour and focus
- Lightweight frontend-only behaviour
- No template overrides required

## Requirements

- Joomla 6
- PHP 8.3 or later
- A frontend template that loads Joomla's Bootstrap modal asset

## Installation

1. Download the latest `plg_system_hiddensecrets.zip` from the [GitHub Releases](https://github.com/brianteeman/hiddensecret/releases) page.
2. In Joomla, go to **System → Install → Extensions** and install the ZIP.
3. Go to **System → Plugins**, find **System - Hidden Secrets**, and enable it.
4. Configure the trigger selector and module position as required.

## Configuration

**Trigger Selector**

The CSS selector for the element that opens the modal on right-click. The default is `.navbar-brand`. Any valid CSS selector can be used, for example `#main-menu`, `.site-header` or `button.admin-trigger`. The selector is validated when the plugin initialises. If it is invalid, the right-click trigger is disabled and a warning is written to the browser console when Debug is enabled. The Konami code trigger continues to work independently.

**Module Position**

The position containing the module output to display in the modal. The default is `hiddensecret`. Create or select a Joomla module, enter this position in its Position field and publish it. Use a position that your template does not otherwise display.

**Modal Title and Size**

The title is optional. The size can be Small, Large, Extra Large or Fullscreen.

**Backdrop, Close on Escape and Focus Modal**

These options control the corresponding Bootstrap modal behaviour. The defaults are intended to provide the expected modal interaction.

**Suppress Browser Context Menu**

When enabled, the browser's normal context menu is suppressed when right-clicking the configured trigger element. The modal still opens when this option is disabled.

**Debug**

When enabled, diagnostic information about the plugin configuration is written to the browser console.

## The Konami code

The modal can also be opened by entering the classic Konami code:

`↑ ↑ ↓ ↓ ← → ← → B A`

This provides an alternative trigger that does not depend on the configured CSS selector.

## Repository structure

The installable Joomla extension is kept in `plg_system_hiddensecrets/`. The repository also contains the update manifest, documentation and GitHub Actions release workflow.

```text
.github/
└── workflows/
    └── release.yml
plg_system_hiddensecrets/
├── language/
│   └── en-GB/
├── media/
│   └── js/
├── services/
│   └── provider.php
├── src/
│   └── Extension/
│       └── HiddenSecrets.php
├── tmpl/
│   └── modal.php
├── changelog.xml
└── hiddensecrets.xml
update.xml
README.md
LICENSE
```

## Creating a release

Releases are built automatically by GitHub Actions.

1. Update the extension version in `plg_system_hiddensecrets/hiddensecrets.xml` and the version in the root `update.xml`.
2. Update `plg_system_hiddensecrets/changelog.xml` with the release notes.
3. Commit and push the changes to `main`.
4. Merge the release changes into `main`, then create and push a version tag in the format `v1.2.0` (replace the example with the new version).

The **Build and publish release** workflow runs when a `v*` tag is pushed. It packages the contents of `plg_system_hiddensecrets/` into `plg_system_hiddensecrets.zip` and attaches that installable ZIP to a GitHub Release.

Joomla's update server reads the root `update.xml`. The download URL points to the ZIP asset attached to the latest GitHub Release.

## License

GNU General Public License version 2 or later. See [LICENSE](LICENSE).
