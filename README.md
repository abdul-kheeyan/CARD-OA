# Abdul Kheeyan - Personal Profile Card

A responsive, professional personal profile webpage created for the **AveFold Software Engineer Practical Assignment**.

The project presents a developer profile with a clean interface, theme switching, social links, clipboard support, and direct email access.

## Features

- Responsive profile card for desktop, tablet, and mobile devices
- Developer name, professional role, location, and introduction
- Technical skills: React.js, JavaScript, and Node.js
- Light and dark themes
- Automatic system theme detection
- Saved theme preference using browser local storage
- Direct Gmail compose option using the **Contact Me** button
- Email copy functionality with clipboard fallback
- Accessible status notifications and keyboard focus states
- Reduced-motion support for users who prefer fewer animations

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- No frameworks or build dependencies

## Project Structure

```text
abdul-profile-card/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Getting Started

No installation or build step is required.

### Option 1: Open Directly

Open `index.html` in any modern browser.

### Option 2: Run a Local Server

Using Python:

```bash
cd abdul-profile-card
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Serving the project through a local server is recommended because clipboard access works most reliably on localhost or HTTPS.

## Testing Checklist

Test the project with the following steps:

1. Open the page in a desktop browser and verify the profile layout.
2. Open the page in a mobile or narrow browser window and confirm that the content remains readable.
3. Select the theme button and verify the light and dark modes.
4. Refresh the browser and confirm that the selected theme remains saved.
5. Clear `abdul-profile-theme` from local storage to test automatic system theme detection.
6. Select **Contact Me** and verify that Gmail opens in a new tab with the recipient and subject prefilled.
7. Select **Copy Email** and paste the copied address into a text field.
8. Navigate through buttons and links using the keyboard.
9. Test the page with browser zoom and reduced-motion settings enabled.

## Contact Configuration

The email address is configured in both the HTML and JavaScript files.

```text
abdulkheeyan@gmail.com
```

To use a different email address, update the contact link and visible email address in `index.html`, and update `CONTACT_EMAIL` in `js/script.js`.

## Deployment

The project can be deployed on any static hosting platform.

### Vercel

1. Push the project to GitHub or another Git repository.
2. Import the repository in Vercel.
3. Select `abdul-profile-card` as the project root if required.
4. Choose the **Other** framework preset.
5. Leave the build command blank.
6. Set the output directory to `.` if prompted.
7. Deploy the project.

The deployed HTTPS URL can be used for browser testing and submission.

## Assignment Requirements

This project fulfills the practical assignment requirements:

- Displays the candidate's name and professional role
- Displays three technical skills
- Includes a functional light/dark mode
- Provides a responsive layout across screen sizes
- Adds useful extra functionality such as Gmail compose and email copying

## Author

**Abdul Kheeyan**  
Frontend Engineer | Full Stack Developer
