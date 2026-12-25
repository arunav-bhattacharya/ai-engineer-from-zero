# Search over 10 million documents

## Assumptions
- 10 million documents, 3 chunks each: 30 million chunks with 768 numbers for each vector.
- 4 bytes for each number: 92.4 GB of vectors. 2 bytes: 46.3 GB. 1 bit: 3.1 GB. The index graph comes on top.
- 20 searches per second, 50,000 new or changed documents per day.

## Flow
1. A new document goes to a queue. A worker cuts it into chunks, embeds them, and saves the groups that can open it.
2. At a search, first read the groups of the user from the login, and filter on them in the database.
3. Then get 100 chunks by keywords and 100 by the 1-bit vectors -> join the two lists.
4. Then sort the best 200 again with the full vectors, and show 10 documents with a link.

## Tests
- Recall: for 500 real searches, compare the index with an exact search over the same documents. The target is 95 of 100.
- A user with no group gets 0 results. Run this test for each release.
- 50 searches with a known right document, part of the eval set.

## Failures
- A deleted document still shows: the delete goes through the same queue, and a check finds stale chunks each night.
- A new embedding model: embed all chunks into a second column, compare the recall, then switch. Rollback is the old column.
- The vector part is down: fallback to the keyword search, and say so on the page.

## Cost
- Embed once: 30 million chunks at 400 tokens are 12 billion tokens. Multiply by the price of your model.
- Memory is the bill that stays: 3.1 GB of 1-bit vectors in memory, and 92.4 GB on disk.
- No model call per query, only one embedding of about 20 tokens.
