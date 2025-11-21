import React from 'react';
import { createRoot } from 'react-dom/client';

// Viết React component trực tiếp trong file này (function declaration)
function Hello() {
  return (
    <div className="p-4 text-white rounded-lg bg-black shadow-lg">
      <h1 className="text-2xl font-bold">Hello</h1>
      <p className="mt-2">This is a custom element powered by React and Tailwind CSS</p>
    </div>
  );
}

// Tự động init React component
function init() {
  const container = document.getElementById('hello-root');
  if (container) {
    const root = createRoot(container);
    root.render(<Hello />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
