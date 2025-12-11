# Portfolio Website - Organized Structure

## 📁 Project Structure

```
portfolio/
├── index-new.html          # Main HTML file (organized version)
├── index.html              # Original single-file version
├── script.js               # Main JavaScript file
├── README.md               # This file
│
├── sections/               # HTML sections (modular)
│   ├── header.html
│   ├── hero.html
│   ├── about.html
│   ├── skills.html
│   ├── experience.html
│   ├── projects.html
│   ├── certifications.html
│   ├── contact.html
│   └── footer.html
│
├── css/                    # Stylesheets (modular)
│   ├── base.css           # Base styles & variables
│   ├── header.css         # Navigation & header
│   ├── hero.css           # Hero section with carousel
│   ├── about.css          # About section
│   ├── skills.css         # Skills section
│   ├── experience.css     # Experience timeline
│   ├── projects.css       # Projects grid
│   ├── certifications.css # Certifications
│   ├── contact.css        # Contact form
│   ├── footer.css         # Footer & scroll button
│   └── responsive.css     # Mobile responsive styles
│
└── js/                     # JavaScript files
    └── loader.js          # Section loader script
```

## 🚀 Getting Started

### Option 1: Use Organized Version (Recommended)
1. Open `index-new.html` in your browser
2. This version loads sections dynamically from the `sections/` folder
3. Each section and style is separated for easy maintenance

### Option 2: Use Single File Version
1. Open `index.html` in your browser
2. All HTML is in one file (original version)

## 📝 How to Edit

### Editing Content
- **Header/Navigation**: Edit `sections/header.html`
- **Hero Section**: Edit `sections/hero.html`
- **About**: Edit `sections/about.html`
- **Skills**: Edit `sections/skills.html`
- **Experience**: Edit `sections/experience.html`
- **Projects**: Edit `sections/projects.html`
- **Certifications**: Edit `sections/certifications.html`
- **Contact**: Edit `sections/contact.html`
- **Footer**: Edit `sections/footer.html`

### Editing Styles
Each section has its own CSS file in the `css/` folder:
- Modify specific section styles in their respective CSS files
- Global styles and variables are in `css/base.css`
- Mobile responsive styles are in `css/responsive.css`

## ✨ Features

- **Dark/Light Mode Toggle** - Persistent theme preference
- **Image Carousel** - Background carousel with overlay effect
- **Responsive Design** - Mobile-friendly navigation and layout
- **Smooth Scrolling** - Smooth navigation between sections
- **Modular Structure** - Easy to maintain and update
- **Multimedia Focus** - Tailored for multimedia & IT professionals

## 🎨 Customization

### Change Colors
Edit the CSS variables in `css/base.css`:
```css
:root {
    --primary: #000;
    --secondary: #666;
    --accent: #0066ff;
    --bg: #fff;
    --bg-alt: #f8f9fa;
    --border: #e0e0e0;
}
```

### Add Carousel Images
Replace these images in the `sections/hero.html`:
- carousel1.jpg
- carousel2.jpg
- carousel3.jpg
- carousel4.jpg

### Update Personal Information
- Name and title: `sections/hero.html`
- About text: `sections/about.html`
- Skills: `sections/skills.html`
- Work experience: `sections/experience.html`
- Projects: `sections/projects.html`
- Certifications: `sections/certifications.html`
- Contact info: `sections/contact.html`

## 🌐 Deployment

To deploy this website:
1. Use `index-new.html` as your main file
2. Upload all folders (sections/, css/, js/) to your web server
3. Make sure your server supports loading external HTML files

**Note**: If your hosting doesn't support dynamic loading, use `index.html` instead (single file version).

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Technologies Used

- HTML5
- CSS3 (CSS Variables, Grid, Flexbox)
- Vanilla JavaScript
- No external dependencies
