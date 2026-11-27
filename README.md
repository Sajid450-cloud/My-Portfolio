# Ali Akhar | IT Portfolio

A responsive personal IT portfolio website, created for the Cloud Computing additional learning activity (Department of Information Technology, University of Sindh, Jamshoro).

## Features
- All 14 required sections: Home, About, Career Objective, Education, Technical Skills, Projects, Case Study, Experience, Certifications, Achievements, CV, Profiles, Contact, Navigation and Footer
- Optional sections that appear when content is added
- Responsive layout for desktop, tablet and mobile
- Skip link, keyboard-friendly menu and visible focus outlines
- Viewable and downloadable PDF CV
- Light and dark mode
- Three working demo projects in `demos/`
- Contact form that opens an email draft (no server or API keys)

## Technology
HTML, CSS and JavaScript. No build step or dependencies.

## Project structure
```
index.html      Page structure
css/style.css   Styles and responsive rules
js/data.js      Portfolio content (edit this file)
js/main.js      Displays the content and handles the menu and form
assets/         Images, icons and CV
demos/          Study Task Planner, GPA Calculator, Cloud Service Model Quiz
```

## Run locally
Open `index.html` in a browser, or run `python -m http.server 8000` in this folder and visit http://localhost:8000.

## Deployment
To deploy, import this repository into Vercel or Netlify through Git integration. No build command is needed; the publish directory is the repository root.

- Live website: _add your URL_
- Repository: _add your URL_

## Credits
- Fonts: Bricolage Grotesque and Source Sans 3 from Google Fonts
- Border pattern: original SVG inspired by Sindhi ajrak geometry
- Website code, design, text drafts and demo projects created with the help of an AI assistant (Claude by Anthropic)
