# Change request record

A reviewer changes one requirement of your project. You keep a record of what happened. Copy this file, fill it in, and put the five answers in `change_request` of your submission JSON.

1. Requirement: what the reviewer changed, in one sentence. Example: the cost limit goes from $0.01 to $0.004 per request.
2. Original results: the numbers of your submitted version against the new requirement. Copy them from your last run.
3. Feedback: what the reviewer said, in their words.
4. Revision: what you changed, and why. Link the commit.
5. New results: the same numbers after the change, from a new run on a clean tree.

Use the same eval cases before and after. Do not tune on the transfer cases in `helper/transfer/`: they are for assessment only.
