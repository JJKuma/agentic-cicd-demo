# To-do list demo

A small public web page used to learn CI/CD with a Claude agent. Plain HTML, CSS and JavaScript.

## Commands

- `npm test`: run the tests
- `npm start`: open the app at http://localhost:4173

## Layout

- `site/`: everything that gets published
- `site/todo.js`: the rules. Keep it free of page code
- `site/app.js`: connects the page to the rules
- `tests/`: tests for `todo.js`

## Rules

- Make the smallest change that does the task.
- Add or update a test whenever behaviour changes. Never delete or weaken a test to make it pass.
- Run `npm test` before finishing, and report the result.
- Do not add dependencies or a build step without asking.
- Show user text with `textContent`, never `innerHTML`.
- Use relative links (`./app.js`), because the site is published under a sub-path.
- This repo is public: no secrets, personal data or work-related content.
- Do not edit `.github/` or this file unless the task asks for it.
