# jQuery-Taobao

A replica of the Taobao homepage built with jQuery

## Project Overview

This is a Taobao homepage replica project developed using jQuery 3.7.1, fully reproducing the core functional modules and visual effects of the Taobao homepage. The project is built using native HTML/CSS/JavaScript, with CSS developed using the SCSS preprocessor.

## Technology Stack

- **HTML5**: Semantic webpage structure
- **CSS3**: Styling, including Flexbox layout and animation effects
- **SCSS**: CSS preprocessor for easier style management and maintenance
- **jQuery 3.7.1**: JavaScript library for DOM manipulation and interaction handling
- **Custom Swiper**: A pure native JavaScript carousel component

## Core Functional Modules

### 1. Top Navigation Bar
- Global Shopping menu entry
- Login/Registration entry
- Dropdown menu interactions

### 2. Search Area
- Taobao search bar
- Popular search keywords
- Store type selector
- Search button

### 3. Carousel Display
- Brand carousel display
- User favorite recommendations carousel
- "You May Also Like" product carousel
- Supports previous/next pagination and page indicators

### 4. Left-side Category Navigation
- Product category links
- Popular category recommendations
- Icon font display

### 5. User Information Section
- User avatar display
- Account information
- Shopping cart
- My favorites
- Purchase progress tracking

### 6. Product Display
- "You May Also Like" product list
- Product image and name display
- Load more functionality

### 7. Bottom Toolbar
- Quick action buttons
- Back to top functionality

## Project Structure

```
jquery-taobao/
├── css/
│   ├── font.css          # Icon font styles
│   ├── main.min.css      # Main styles (compressed)
│   ├── main.scss         # Main styles source file
│   ├── media.min.css     # Responsive styles (compressed)
│   ├── media.scss        # Responsive styles source file
│   └── swiper.min.css    # Carousel component styles
├── font/
│   ├── tb-font.woff      # Icon font (WOFF)
│   └── tb-font.woff2     # Icon font (WOFF2)
├── img/
│   └── [Image resources]
├── js/
│   ├── jquery3.7.1.min.js # jQuery library
│   ├── main.js            # Main logic script
│   └── swiper.js          # Carousel component script
└── index.html            # Homepage entry file
```

## Usage Instructions

1. Clone or download the project to your local machine
2. Open the `index.html` file directly in your browser to preview

```bash
# If using a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000
```

## Development Notes

### CSS Development
The project uses SCSS for styling. To modify styles:

```bash
# Install dependencies
npm install sass

# Watch SCSS files for changes
sass --watch css/main.scss:css/main.min.css --style compressed
sass --watch css/media.scss:css/media.min.css --style compressed
```

### JavaScript Development
- `main.js`: Contains page interaction logic and event bindings
- `swiper.js`: Core implementation of the carousel component, supporting custom configurations

## Browser Compatibility

- Latest Chrome
- Latest Firefox
- Latest Safari
- Latest Edge
- IE 11+ (some animation effects may not be supported)

## Notes

1. This project is for learning and communication purposes only; do not use it for commercial purposes.
2. Taobao trademarks and related rights belong to Alibaba Group.
3. All image resources used in this project are placeholders; replace them with legitimate resources in actual use.

## Contributions

Pull requests and issues are welcome to improve this project.

## License

This project is intended solely for learning and communication purposes.