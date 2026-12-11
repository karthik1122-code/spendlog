# What changed on the recruiter-polish branch

Only the README changed. No code.

1. **A live-demo line** with the free Render wake-up note.
2. **An "At a glance" section.** Why a small app: it's built to be explained end to end. Then the details that matter: per-user scoping, login limiting, server-side search with paging, and CSV formula neutralising.
3. **A results table:**
   - 23 API tests pass with no database, because `createApp` takes injected models
   - the Playwright journey runs in CI
   - after 5 wrong passwords, login is refused with 429, even with the right password (`server/tests/api.test.js`)
4. **Fixed a stale count:** the Run it block said 16 API tests; it is 23.
5. **A Mermaid diagram** of the layers: React, then middleware, routes, controllers, services, models, MongoDB.

CI already runs the tests, the build and the browser journey against MongoDB, so it was left as it was.

## If an interviewer asks

- **"Are these your numbers?"** Yes. Each one is printed by a command in the table, and you can run it in front of them. Never quote a number you can't reproduce.
- **"Why do you list limits?"** Because a number without its catch is misleading. Saying the limit first shows you understand what the number does and doesn't prove.
- **"What does the diagram show?"** Walk it left to right: where a request enters, what checks it passes, where data is stored.
