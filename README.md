# Understand Anything demo

The example computes an order total using a small product catalog. Run it with
`node demo/main.mjs` and expect `850`.

Open this repository in a fresh Codex task and send `$understand --language ru`.
The skill builds the graph in `.ua/knowledge-graph.json`. Its first run builds
the bundled engine and requires Node.js 22 or newer, pnpm 10 or newer, Python 3,
and access to the npm registry for dependencies.

The skills and their runtime are bundled in `.agents/` from
[Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything/tree/b232f356446295e4eaa05b9b285e08ce5cd5e8a0)
under the MIT license. `.understandignore` keeps the bundled engine out of the
demo graph.
