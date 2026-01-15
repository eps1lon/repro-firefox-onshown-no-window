# Repro for missing `window` object in `ExtensionSidebarPane.onShown` callback in Firefox

Repro for https://bugzilla.mozilla.org/show_bug.cgi?id=2010549.
`ExtensionSidebarPane.onShown` callback in Firefox DevTools does not receive a `window` object despite `setPage` being called.

## Steps to reproduce

1. Go to about:debugging#/runtime/this-firefox
1. Click "Load Temporary Add-on"
1. Select ./web-ext-artifacts/repro_firefox_onshown_no_window-1.0.0.zip
1. Go to any page
1. Open DevTools

## Expected behavior

No error. Content in the sidebar pane is "Hello from the extension sidebar pane!".

## Actual behavior

`main.js` errors with "Uncaught TypeError: can't access property "container", portal is undefined" because `ExtensionSidebarPane.onShown` callback's `portal` argument is `undefined`.
Content in the sidebar pane remains "Expected to be replaced by scripting.".

## Notes

The expected behavior comes from https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/devtools/panels/ExtensionSidebarPane/onShown#listener and the observed behavior in Chrome
