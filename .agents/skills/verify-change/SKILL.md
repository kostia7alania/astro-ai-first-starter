---

name: verify-change
description: Review and verify an Astro change against its user-facing criteria.
---

1. Read the task's acceptance criteria and changed files. Check static rendering and hydration boundaries.
2. Run pnpm verify. For deployment, use the actual base path and verify static links and a direct route reload.
3. Record outcome and any unverified test. If a reviewer is available, give them the spec, diff and test results independently.
4. Inspect the final diff for secrets, unexplained dependencies, unrelated changes and regressions.
