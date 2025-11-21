# React Components Structure

## Cách thêm React Component mới:

### Bước 1: Tạo Component file
Tạo file component trong `src/react/`, ví dụ: `MyComponent.jsx`

```jsx
import React from 'react';

export const MyComponent = () => {
  return (
    <div className="p-4">
      <h1>My Component</h1>
    </div>
  );
};
```

### Bước 2: Tạo Entry file
Tạo file entry, ví dụ: `my-component-entry.jsx`

```jsx
import { MyComponent } from './MyComponent';
import { autoInitReact } from './utils/react-init';

// Tự động init vào element có id="my-component-root"
autoInitReact('my-component-root', MyComponent);
```

### Bước 3: Thêm vào vite.config.js
Mở `vite.config.js` và thêm entry vào `input`:

```js
input: {
  hello: resolve(__dirname, 'src/react/hello-entry.jsx'),
  'my-component': resolve(__dirname, 'src/react/my-component-entry.jsx'), // Thêm dòng này
},
```

### Bước 4: Thêm vào Liquid file
Trong section/block Liquid của bạn:

```liquid
<div id="my-component-root"></div>
<script src="{{ 'my-component.js' | asset_url }}" type="module" defer></script>
```

### Bước 5: Build
```bash
npm run build:react
# hoặc
npm run dev:react
```

## File structure:
```
src/react/
├── Hello.jsx                    # Component
├── hello-entry.jsx              # Entry point
├── MyComponent.jsx              # Component mới
├── my-component-entry.jsx       # Entry point mới
└── utils/
    └── react-init.js            # Helper functions
```

## Notes:
- Container ID phải match với `autoInitReact('container-id', Component)`
- Tên file entry nên match với key trong vite config
- File output sẽ là `assets/[name].js` (theo entry key)

