import React from 'react';
import { createRoot } from 'react-dom/client';

/**
 * Helper function để init React component vào một element
 * @param {HTMLElement} container - Element container để render React
 * @param {React.Component} Component - React component cần render
 */
export function initReactComponent(container, Component) {
  if (!container) {
    console.error('Container not found for React component');
    return;
  }

  const root = createRoot(container);
  root.render(React.createElement(Component));
}

/**
 * Helper function để tự động init React component khi DOM ready
 * @param {string} containerId - ID của container element
 * @param {React.Component} Component - React component cần render
 */
export function autoInitReact(containerId, Component) {
  function init() {
    const container = document.getElementById(containerId);
    initReactComponent(container, Component);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

