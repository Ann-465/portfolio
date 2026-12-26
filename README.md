# Anh Doan — Static Portfolio (GitHub Pages Ready)

This is the static HTML, CSS, and JavaScript version of the `hw21` portfolio, converted from PHP/MySQL so it can be hosted for free on **GitHub Pages**.

## What Changed
- Converted `index.php`, `school.php`, `work.php`, `hobby.php`, and `contact.html` into standalone static pages (`index.html`, `school.html`, `work.html`, `hobby.html`, `contact.html`).
- Removed PHP/MySQL dependencies, credentials, authentication pages (`login.php`, `register.php`, `result.php`, `function.php`, `query_contact.php`, `navigation.php`, `contact.php`), and homework test files (`test.php`, `jstest.html`, `shopping-list.html`, `event-listener.js`, `html-event-handler.js`, `shopping-list.js`).
- Removed macOS/Dreamweaver metadata (`__MACOSX`, `.DS_Store`, `_notes`).
- Fixed broken relative paths (`../../hw11/assets/...`, `../../hw14/assets/...`, `assets/hobby.html`) and fixed the LinkedIn URL to `https://www.linkedin.com/in/minh-anh-doan-600b94291`.
- Replaced the PHP contact form with a static client-side validated form that opens a pre-filled `mailto:` email draft.
  - **Action needed:** Open `js/main.js` and replace `your-email@example.com` with your preferred email address.
- Replaced the missing `work-4.jpg` background on the 4th Work card with a clean CSS gradient.

## How to Deploy to GitHub Pages (Free)
1. Create a new public repository on GitHub (for example, `portfolio` or `<your-username>.github.io`).
2. Upload the **contents** of this folder (`index.html`, `school.html`, `work.html`, `hobby.html`, `contact.html`, `css/`, `fonts/`, `images/`, `js/`) to the root of that repository.
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then click **Save**.
6. Wait 1–2 minutes and your live site URL will appear at the top of the Pages settings screen.
