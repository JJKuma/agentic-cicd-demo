# To-do list demo

A small app for learning CI/CD with a Claude agent.

```bash
npm test
npm start
```

Then open http://localhost:4173. Needs Node 22+ and Python 3. Tasks are saved only in your browser.

## How a change goes live

1. Open a pull request. The tests must pass before it can be merged.
2. Merging updates [staging](https://jjkuma.github.io/agentic-cicd-demo/staging/).
3. The owner checks staging, then approves the waiting **Deploy** run.
4. [Production](https://jjkuma.github.io/agentic-cicd-demo/) updates to the same version.

## Asking Claude for a change

1. The owner opens an issue that says what to change and includes `@claude`.
2. Claude writes the change and opens a pull request. It takes a few minutes.
3. The tests and Claude's review run on it. The owner decides whether to merge.

To ask for something different, comment on the issue with `@claude`. This opens a new pull request, so close the old one. Only the owner's requests start Claude.
