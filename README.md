# E-commerce Component Library

A lightweight, customizable component library for e-commerce websites built with Alpine.js and Tailwind CSS. This project provides a solid foundation for building modern, responsive e-commerce interfaces with a clean and maintainable codebase.

## Features

- 🎨 Modern, clean design system
- ⚡ Lightweight and fast
- 📱 Fully responsive components
- 🎨 Customizable color scheme
- 🧩 Reusable UI components
- 🛠️ Easy to extend and modify

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/component-library.git
   cd component-library
   ```
   
   Or create a new repository and push to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/component-library.git
   git push -u origin main
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

### Development

To start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production

To create a production build:

```bash
npm run build
# or
yarn build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
.
├── components/           # Reusable components
│   ├── layout/          # Layout components (headers, footers, etc.)
│   ├── content/         # Content components (cards, lists, etc.)
│   ├── interactive/     # Interactive components (modals, dropdowns, etc.)
│   └── system/          # System components (theming, utilities)
├── static/              # Static assets
│   ├── css/             # Custom CSS
│   ├── js/              # JavaScript files
│   └── images/          # Image assets
├── index.html           # Main HTML file
├── package.json         # Project dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── README.md            # Project documentation
```

## Components

### Layout Components

- `Container` - Responsive container with max-width
- `Grid` - Flexible grid system
- `Header` - Site header with navigation
- `Footer` - Site footer with multiple columns

### Content Components

- `Card` - Product and content cards
- `Badge` - Status and category indicators
- `Typography` - Text styles and headings

### Interactive Components

- `Button` - Various button styles
- `Form` - Form elements and validation
- `Modal` - Dialog boxes and alerts
- `Dropdown` - Dropdown menus
- `Accordion` - Collapsible content

## Customization

### Colors

Edit the `tailwind.config.js` file to customize the color palette:

```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#A7144C',
          light: '#c71d5d',
          dark: '#8a0f3d'
        },
        // Add more custom colors as needed
      }
    }
  }
}
```

### Typography

Customize fonts in `tailwind.config.js`:

```js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cardo', 'serif']
      }
    }
  }
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Safari (iOS 12+)
- Chrome for Android

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- [Alpine.js](https://alpinejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Heroicons](https://heroicons.com/)
