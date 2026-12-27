---
description: Search SmriTea memories for context relevant to a topic
---

Search SmriTea memories for context relevant to: $ARGUMENTS

Steps:
1. Call `search_memories` with the topic as query and `limit: 10`
2. If results are sparse or not relevant, try again with a broader or rephrased query
3. Summarize the relevant memories found in a concise paragraph before continuing
4. If no memories found, say so and proceed without fabricating context

Notes:
- `add_memory` returns a job handle at once and does not wait. A memory just added may not be searchable yet, so search later.
- Quick-mode results are whole Chunk text with Chunk ids. Do not pass those ids to `get_memory` or `delete_memory`.
