# Tab Title Viewer

A simple Google Chrome extension that displays the title of the current active tab in the extension's popup window.

## Description

This is a basic boilerplate Chrome extension created with Manifest V3. Its purpose is to demonstrate how to access tab information using the `chrome.tabs` API. When the user clicks the extension icon and then clicks the "Get Tab Title" button, the title of the currently active tab is fetched and displayed.

## Features

* View the title of the current tab with a single click.
* Simple and lightweight popup interface.
* Built using Manifest V3.

## Files Included

* **`manifest.json`**: The core file that defines the extension's properties, permissions, and behavior.
* **`popup.html`**: The HTML structure for the popup window that appears when the extension icon is clicked.
* **`popup.js`**: The JavaScript logic that handles the button click event and fetches the tab title.
* **`icon.jpg`**: The icon for the extension.

## How to Install and Use

To load this extension in your browser for testing:

1.  **Download the Code**: Download or clone this repository to your local machine.
2.  **Open Extensions Page**: Open your Chromium-based browser (like Google Chrome, Microsoft Edge, Brave, etc.) and navigate to the extensions management page. You can usually find this at `chrome://extensions`.
3.  **Enable Developer Mode**: In the top right corner of the extensions page, toggle the "Developer mode" switch to the "on" position.
4.  **Load the Extension**:
    * Click the "Load unpacked" button that appears.
    * A file selection dialog will open. Navigate to the directory where you saved these files (`current_tabtitle_extension`).
    * Select the entire folder and click "Open".
5.  **Use the Extension**:
    * The "Tab Title Viewer" extension icon will now appear in your browser's toolbar.
    * Click the icon to open the popup.
    * Click the "Get Tab Title" button to see the title of your current tab.
