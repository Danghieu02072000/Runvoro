import React from 'react';
import { createRoot } from 'react-dom/client';

function ExampleEntry() {
  return (
    <div className="p-4 bg-green-600 text-white rounded">
      <h3 className="text-lg font-bold">Example Entry</h3>
      <p className="mt-2">This is a quick test for JSX in a .jsx entry file.</p>
      <button
        className="mt-3 px-3 py-1 bg-white text-green-600 rounded"
        onClick={() => alert('Example button clicked')}
      >
        Test
      </button>
    </div>
  );
}

function init() {
  const el = document.getElementById('example-root');
  if (el) {
    const root = createRoot(el);
    root.render(<ExampleEntry />);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else init();
