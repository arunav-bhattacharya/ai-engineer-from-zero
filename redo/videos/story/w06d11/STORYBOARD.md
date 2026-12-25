# Ingest documents with a queue: storyboard

**Claim:** Save the file and its job together, let a worker do the slow part, and make a second run harmless, because a job can always come back.

**The idea:** Olivia uploads a page, and she does not wait for the slow model. The page and its job are saved, and a worker does the rest. The mail room of a company does the same with parcels, tickets on a rail and clerks.

| Real thing | In the story |
|---|---|
| The file | The parcel |
| The job | The ticket |
| The queue | The rail |
| The worker | The clerk |
| The dead-letter queue | The shelf for the manager |

## Where the comparison stops

1. A clerk remembers that a parcel is already delivered. A worker does not, so the write must be safe to repeat.
2. The facts about Amazon and Kafka come from their documentation. We did not run these services.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Olivia waits for an upload | Flat | 26 s |
| 2 | Save the page, and let her go | Flat | 23 s |
| 3 | A worker does the slow part | Flat | 26 s |
| 4 | A mail room with tickets | 3D | 24 s |
| 5 | Two workers see the same job | Flat | 15 s |
| 6 | Find and lock in one step | Flat | 16 s |
| 7 | A job is only lent | Flat | 16 s |
| 8 | A clerk goes home | 3D | 22 s |
| 9 | Stop before the delete | Flat | 20 s |
| 10 | A second run that does no harm | Flat | 26 s |
| 11 | An old version comes late | Flat | 14 s |
| 12 | Two failures that look the same | Flat | 18 s |
| 13 | Three tries, then away | Flat | 18 s |
| 14 | Repair it, and put it back | Flat | 11 s |
| 15 | A shelf for the manager | 3D | 23 s |
| 16 | Three copies in the top three | Flat | 27 s |
| 17 | One word changes the rule | Flat | 23 s |
| 18 | The same parts at Amazon | Flat | 18 s |
| 19 | Kafka moves one position | Flat | 23 s |
| 20 | Safe when a worker stops | Flat | 31 s |

Total: about 6:59.

### 1. Olivia waits for an upload

**Picture:** Olivia at the help site. The page is cut into pieces, a slow model reads each one. Then a worker that stops halfway.

1. Olivia uploads the new page about late fees to the help site of her company.
2. The site cuts the page into small pieces, and a slow model reads each piece.
3. So Olivia waits, and one error in the middle stops everything.
4. The site can do the slow work later, without her.
5. But what happens to her page when the program that does the work stops halfway?
6. Keep that question in mind.

### 2. Save the page, and let her go

**Picture:** The page and a job go to the site and the queue in the same moment. The site answers Olivia.

1. The path from a file to a search that can find it is called ingest.
2. The site splits it into two parts.
3. First, the site saves the page of Olivia.
4. In the same moment, it puts a job in a queue.
5. A queue is a list of work that waits.
6. Then the site answers Olivia, and she can go.

### 3. A worker does the slow part

**Picture:** Queue, worker, model, search index. The file and its job in one Postgres transaction.

1. Later, a worker takes the job.
2. This program reads the file, cuts it into chunks, and asks the model for a vector for each chunk.
3. A vector is a list of numbers that the search compares.
4. In the lab, the file and its job go into one Postgres database, in one transaction.
5. So a file with no job cannot exist.
6. The user waits for the save, and not for the model.

### 4. A mail room with tickets

**Picture:** The front desk takes a parcel, the ticket hangs on the rail, a clerk works. Each thing gets the name of its part.

1. The mail room of a company works in the same way.
2. The front desk takes a parcel, writes a ticket, and lets the visitor go.
3. The ticket hangs on a rail, and a clerk takes one ticket at a time.
4. The clerk then does the slow work with the parcel.
5. The parcel is the file, the ticket is the job, and the clerk is the worker.

### 5. Two workers see the same job

**Picture:** Two workers at the first job of the queue. A bar: 169 of 200 jobs ran more than one time.

1. Now two workers check the queue at the same moment, and both see the same first job.
2. We tested this with two hundred jobs and four workers.
3. In the first run, one hundred and sixty-nine jobs ran more than one time.

### 6. Find and lock in one step

**Picture:** Worker one locks the first job, worker two goes past it. The bar falls to zero.

1. The repair is a lock.
2. A worker finds a job and locks it in one step.
3. The next worker skips the locked job, and it takes the next one.
4. In the same test, each job then ran exactly one time.

### 7. A job is only lent

**Picture:** A time line of thirty seconds. The worker stops, the lease ends, another worker gets the job.

1. The worker owns its job only for a limited time, here thirty seconds.
2. This time is called a lease.
3. If the worker stops, the lease ends, and another worker gets the job.
4. Make the lease longer than your slowest file needs.

### 8. A clerk goes home

**Picture:** The clerk is gone, the ticket hangs on the rail again, the next clerk takes it. Then the point where the comparison fails.

1. In the mail room, a clerk can go home sick in the middle of the work.
2. Then the ticket goes back to the rail, and the next clerk takes it.
3. But the comparison fails at one point.
4. A clerk remembers that a parcel is already delivered.
5. A worker remembers nothing, so it can do the same work again.

### 9. Stop before the delete

**Picture:** Three chunks are saved, then the worker stops. A second worker runs the job again.

1. A worker saves the three chunks of the page.
2. Then it stops, just before it deletes the job.
3. The lease ends, the job comes back, and a second worker runs it again.
4. Pause, and make a guess.
5. If the worker only adds rows, what does the search of Olivia show?

### 10. A second run that does no harm

**Picture:** Six rows with the fee chunk two times. Then three rows with fixed names that the second run replaces.

1. It shows the fee chunk two times.
2. Three chunks became six, and one useful chunk fell out of the top three.
3. The database gave no error.
4. So the second run must do no harm.
5. Each chunk gets a fixed name, made from its file and its place in the file.
6. The second run finds the same names, and it replaces the rows.
7. Three chunks stay three.

### 11. An old version comes late

**Picture:** Version three is in the index, version two comes late, and the worker writes nothing.

1. Old events can also arrive late.
2. So each job carries the version of its file, and the worker ignores an old version.
3. Accept that a job can run two times, and make the second run harmless.

### 12. Two failures that look the same

**Picture:** A server that restarts, and a file with a broken letter. The first one gets a tick at the second try.

1. The next file is broken.
2. The worker cannot read one letter in it, so it fails at each try.
3. For the worker, all failures look the same.
4. After a restart of the model server, a second try works.
5. For a broken file, no try works.

### 13. Three tries, then away

**Picture:** Try one, two seconds, try two, four seconds, try three, and the dead-letter queue with the text of the error.

1. A limit handles both.
2. After the first failure, the worker waits two seconds.
3. After the second, it waits four.
4. After the third, it moves the job to a separate place, with the text of the error.
5. This place is called a dead-letter queue.

### 14. Repair it, and put it back

**Picture:** A person repairs the cause, the job goes back with zero tries. Without a limit, a loop.

1. A person then repairs the cause, and puts the job back.
2. Set a limit of tries.
3. Without it, a broken file runs again without end.

### 15. A shelf for the manager

**Picture:** A parcel with no address, three clerks, the shelf for the manager.

1. One parcel in the mail room has no address.
2. Three clerks try, one after the other, and no clerk can deliver it.
3. So the parcel goes on a shelf for the manager.
4. The manager finds the address, and the ticket goes back to the rail.
5. The shelf is the dead-letter queue, and the manager is the person who repairs the cause.

### 16. Three copies in the top three

**Picture:** A search with three copies of one page. MinHash compares the texts, and a near copy becomes a link.

1. Every file is in the index now, but some searches get worse.
2. Olivia uploaded the same page for four brands.
3. In our test, three copies of one page took all three top places.
4. So the worker compares the words.
5. It uses a method called MinHash, which turns each text into sixty-four numbers.
6. Similar texts share many of these numbers.
7. For a near copy, the worker saves only a link.

### 17. One word changes the rule

**Picture:** Two sentences that are almost the same. The second check finds the word not, and both stay.

1. But this method has a trap.
2. "You can cancel" and "you cannot cancel" are almost the same text.
3. So the worker makes a second check.
4. It compares the amounts in the two texts, and words such as "not" and "only".
5. If they differ, both chunks stay.
6. Before you merge two texts, check the words that set the rule.

### 18. The same parts at Amazon

**Picture:** The parts of the lab at the left, the names in the documentation of AWS at the right.

1. Perhaps you do this work in the cloud.
2. This part comes from the documentation, because we did not run these services.
3. On Amazon, a queue service holds the job, and a small function does the work.
4. The lease and the dead-letter queue exist in that service, under similar names.

### 19. Kafka moves one position

**Picture:** A queue takes out one bad job. A row of records with one position: the bad record goes to another topic first.

1. Kafka is different when a file is broken.
2. A queue can take out one bad job, and the rest goes on.
3. A Kafka reader keeps only one position in its list of records.
4. So your code must move the bad record to another place first, and then go on.
5. A queue takes out one job.
6. Kafka moves one position.

### 20. Safe when a worker stops

**Picture:** Olivia with four rules. Then the first task for the learner.

1. A worker can stop halfway, and the page of Olivia is still safe.
2. The job comes back, and the second run writes the same rows.
3. Save the file and its job together, and let a worker do the slow part.
4. Give each job to one worker, for a limited time.
5. Make a second run harmless.
6. And after three tries, move a bad file away.
7. Now go to the lab on the page.
8. Stop a worker at the worst moment, and count the chunks.
