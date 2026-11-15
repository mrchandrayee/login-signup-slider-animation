# Login / Sign Up Slider Form Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/login-signup-slider-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, dependency-free recreation of the orange-and-white sliding authentication UI shown in the uploaded screen recording.

## Features
- Orange gradient showcase background
- White rounded authentication card
- Default Sign In form on the left
- "Hello Friend!" orange overlay panel on the right
- Sign Up click slides the orange overlay left and reveals Create Account on the right
- Sign In click reverses the animation and restores the original layout
- Email and password inputs, plus Name on registration
- Basic required-field, email, and password-length validation
- Mobile layout with alternate switch links
- Reduced-motion accessibility support

## Run locally
No dependencies or build step required.

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — both forms and animated overlay panels
- `style.css` — sliding panel transitions, orange theme, responsive layout
- `script.js` — mode switching and client-side demo validation

## Production note
Form submission is a frontend demo only. Connect the forms to a secure backend authentication/registration API for real accounts.

## Extraction note
The video shows a two-panel sign-in/sign-up slider with an orange gradient welcome panel, white form panels, "Hello Friend!", "Welcome Back!", "Create Account", and the Sign In/Sign Up controls. The implementation reconstructs the visible layout and transitions as complete runnable code; source lines not legible in the recording are not claimed as verbatim.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
