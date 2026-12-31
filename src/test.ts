import 'zone.js/testing';
import { runInThisContext } from 'node:vm';
import { beforeAll } from 'vitest';

const viewerUrl = 'https://cdn.jsdelivr.net/gh/techsoft3d/hoops-web-viewer@2020.0.0/hoops_web_viewer.js?v=2021.0.0';

// Load the HOOPS Web Viewer from the same jsDelivr CDN as src/index.html so the
// Communicator global exists in unit tests.
beforeAll(async () => {
  const response = await fetch(viewerUrl);
  if (!response.ok) {
    throw new Error('Failed to load HOOPS Web Viewer: HTTP ' + response.status);
  }
  const source = await response.text();
  // The viewer derives its engine path from the script element that loaded it.
  const script = document.createElement('script');
  script.type = 'text/plain';
  script.src = viewerUrl;
  document.head.appendChild(script);
  runInThisContext(source, { filename: 'hoops_web_viewer.js' });
}, 30000);
