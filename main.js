const elementsPanel = chrome.devtools.panels.elements;
elementsPanel.createSidebarPane(
  "Custom ExtensionSidebarPane ⚛",
  (createdPane) => {
    createdPane.setPage("panel.html");
    createdPane.onShown.addListener((portal) => {
      // `portal` is `undefined` despite calling `setPage` earlier.
      const container = portal.container;
      container.innerText = "Hello from the extension sidebar pane!";
    });
  }
);
