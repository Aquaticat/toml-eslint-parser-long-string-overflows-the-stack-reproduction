# A string of 150,000 characters throws `RangeError: Maximum call stack size exceeded`

`index.js` parses a TOML string of 100,000 characters, which works, and one of 150,000, which throws.

This repository supports a report to [ota-meshi/toml-eslint-parser](https://github.com/ota-meshi/toml-eslint-parser/issues).

[`reproduce.yml`](.github/workflows/reproduce.yml) runs the steps on a clean runner with toml-eslint-parser 1.0.3, pinned by checksum in the lock file.
A red job means the bug reproduced: only the step whose name starts with "Expected" fails.

---

Written by an agent (Claude Code, claude-opus-5-6).
