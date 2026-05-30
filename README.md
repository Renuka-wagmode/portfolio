# Renuka Waghmode — Portfolio Website

A modern, responsive single-page portfolio built with HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5.

## Quick Start

1. **Profile photo** — Included at `assets/profile.png`.

2. **Open locally** — Double-click `index.html` or run:
   ```bash
   cd C:\Users\waghm\renuka-portfolio
   python -m http.server 8080
   ```
   Then visit: http://localhost:8080

## Project Structure

```
renuka-portfolio/
├── index.html          # Main SPA markup
├── style.css           # Custom styles (dark theme, glassmorphism)
├── script.js           # Typing, scroll, form validation
├── assets/
│   ├── profile.png     # Profile headshot
│   └── Renuka-Waghmode-Resume.pdf
└── README.md
```

## Contact Form Setup (Optional)

### Option A — Formspree (Recommended, free tier)

1. Create an account at https://formspree.io
2. Create a new form and copy your form endpoint
3. In `script.js`, set:
   ```js
   formspreeEndpoint: "https://formspree.io/f/YOUR_FORM_ID",
   ```
4. In `index.html`, uncomment the `action` attribute on the contact form

### Option B — EmailJS

Sign up at https://www.emailjs.com and wire their SDK in `script.js` `handleSubmit`.

### Default behavior

Without Formspree configured, submitting the form opens your email client with a pre-filled message.

## Deploy for Free

| Platform | Steps |
|----------|-------|
| **GitHub Pages** | Push to `Renuka-wagmode/portfolio`, enable Pages on `main` branch |
| **Netlify** | Drag & drop the folder at https://app.netlify.com/drop |
| **Vercel** | Import the GitHub repo |

## Customization

- **Colors**: Edit CSS variables in `style.css` (`:root` block)
- **Typing roles**: Edit `typedStrings` in `script.js`
- **Projects**: Update cards in `index.html` `#projects` section

## Links

- GitHub: https://github.com/Renuka-wagmode
- LinkedIn: https://www.linkedin.com/in/renuka-waghmode-a59378291
- Email: renukawaghmode83@gmail.com
