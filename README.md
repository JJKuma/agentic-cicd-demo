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
