# 404 logic

Official website project for the school coding club

## Project idea
404 logic is a student friendly digital hub that gathers learning resources projects challenges events and club joining in one modern retro tech style website

## Pages
- Home
- Library
- Roadmaps
- Projects
- Challenges
- Events and News
- Join Us
- About

## Tech used
- HTML
- CSS
- JavaScript

## How to run
1 Open the project folder
2 Double click `index.html`
3 Or run a local server for the best experience

### Simple local server option
If you have Python installed run

```bash
python -m http.server 8000
```

Then open

```text
http://localhost:8000
```

## Project structure
```text
404-logic/
│
├── index.html
├── library.html
├── roadmaps.html
├── projects.html
├── challenges.html
├── events.html
├── join.html
├── about.html
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   ├── data.js
    │   └── main.js
    └── img/
```

## Formspree
The join form is connected with Formspree using this endpoint

```text
https://formspree.io/f/xdapbbao
```

You can change it easily in `join.html` and `assets/js/main.js`

## Notes for students
- Most content is example content and can be edited easily
- Add real club projects events and members whenever needed
- The style is responsive and works on mobile and desktop
- The JavaScript file contains rendering logic for library cards projects roadmaps events and the join form
