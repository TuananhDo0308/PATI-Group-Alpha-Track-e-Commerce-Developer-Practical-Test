# Sculptique Lymphatic Drainage Landing Page Clone

## Project Description

This is a front-end UI clone of the e-Commerce landing page for Sculptique's "Lymphatic Drainage Capsules" product (trysculptique.com/products/lymph-cc-select). The project was built as part of the practical assessment for the Alpha - eCommerce Developer Track.

### Assessment Objectives
- Recreate the pixel-perfect layout of the reference page.
- Ensure responsiveness across desktop, tablet, and mobile.
- Implement UI interactions (hover states, sliders, popups).
- Maintain clean, structured, and readable code.
- Use HTML, CSS (Tailwind if applicable), and JavaScript as needed.

### Tech Stack
- **HTML5**: Page structure.
- **CSS3**: Styling, responsive design.
- **JavaScript/jQuery**: Interactions, sliders (Slick Carousel), events.
- **Fonts**: Montserrat, Trirong, Lora, Nunito from CDN.
- **Libraries**: Slick Carousel for sliders, Judge.me for reviews.

## Project Structure
```
kWJeeibFDRV2.com/
├── index.html                 # Main page
├── assets/
│   ├── css/
│   │   ├── global.css         # Base styles, fonts, variables
│   │   ├── main.css           # Main layout styles
│   │   ├── product.css        # Product page styles
│   │   ├── reviews.css        # Reviews section styles
│   │   ├── purchase-options.css # Purchase selector styles
│   │   ├── carousel.css       # Slick carousel styles
│   │   └── product-bundles.css # Bundles styles
│   └── js/
│       ├── product-selector.js # Product selection logic
│       ├── button-events.js    # Button event handlers
│       ├── scroll-animations.js # Scroll animations
│       ├── shopify-init.js     # Shopify initialization
│       └── reviews-section.js  # Reviews configuration
└── cdn/
    ├── fonts/                 # Font files
    ├── metaImages/            # Meta images (favicon, etc.)
    └── shop/
        ├── files/             # Product images
        ├── icon/              # Icons
        └── videos/            # Video files
```

## How to Run the Project

### Requirements
- Modern web browser (Chrome, Firefox, Safari).
- Local server (e.g., VS Code Live Server extension, or Python/Node.js server).

### Running Instructions
1. **Clone or download** the project folder to your machine.
2. **Start a local server** in the project root directory:
   - Using VS Code: Install "Live Server" extension, right-click `index.html` and select "Open with Live Server".
   - Using Python: Run `python -m http.server 8000` (or `python3 -m http.server 8000`), then navigate to `http://localhost:8000/kWJeeibFDRV2.com/index.html`.
   - Using Node.js: Install `http-server` globally (`npm install -g http-server`), then run `http-server` and go to the provided URL.
3. The page will load and display the landing page in your browser.

### Notes
- Do not open `index.html` directly by double-clicking, as relative paths require a server to load correctly.
- Ensure the server is running from the project root to maintain correct paths (./assets/, ./cdn/).
- Videos and images may require loading from CDN if not available locally.

## Technical Decisions
- **Responsive**: Using media queries and flexbox/grid.
- **Performance**: Preload metadata for videos, defer scripts.
- **Accessibility**: Alt texts, semantic HTML.
- **AI Usage**: Used AI for initial code generation, then manually refined.

## Contact
If you have questions about the assessment or code, please contact as per the test email instructions.

---

*This is a submission for the Alpha eCommerce Developer Track. Code is optimized to match pixel-perfect with the reference page.*