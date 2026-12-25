# Ingest documents with a queue: storyboard

**Claim:** Save the file and its job together, let a worker do the slow part, and make a second run harmless, because a job can always come back.

**The idea:** An editor waits for an upload, and half of the page gets lost. Olivia, the developer, puts a queue between the upload and the slow model. The comparison comes one time: a mail room with tickets. After it, only the work of Olivia: the transaction, the lock, the lease, a job that runs two times, a broken file, near copies, the test that stops a worker, and the same parts in the cloud.

| Real thing | In the story |
|---|---|
| The file | The parcel |
| The job | The ticket |
| The queue | The rail |
| The worker | The clerk |
| The dead letter queue | The shelf for the manager |

## Where the comparison stops

1. A clerk remembers that a parcel is already delivered. A worker does not, so the write must be safe to repeat: steps 7 and 8.
2. The facts about Amazon and Kafka come from their documentation. We did not run these services.
3. The broken upload of the editor is an example. The counts are real runs of the lab.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | Half of the page |  | 33 s |
| 2 | Too much work in one request |  | 29 s |
| 3 | Save the page and a job |  | 27 s |
| 4 | A mail room with tickets |  | 31 s |
| 5 | Two workers, one job |  | 30 s |
| 6 | A job is only lent |  | 27 s |
| 7 | The same job runs two times |  | 28 s |
| 8 | Make the second run harmless |  | 27 s |
| 9 | Where a broken file goes |  | 29 s |
| 10 | Copies push good pages out |  | 29 s |
| 11 | A test that stops the worker |  | 29 s |
| 12 | The same parts in the cloud |  | 28 s |
| 13 | When do you need a queue? |  | 22 s |
| 14 | Dos and don’ts |  | 30 s |
| 15 | The whole path, and your turn |  | 30 s |

Total: about 7:08.

### 1. Half of the page

**Picture:** An editor uploads a help page and waits. Four blocks go one after the other to a slow model. After two blocks, the line breaks, and two blocks fall. Then the blocks stand on a belt as jobs, and a worker takes them one by one.

1. An editor uploads a new help page to your site, and waits.
2. For the search of your site, a slow AI model must read each piece of the page.
3. Then the connection breaks. Two pieces are in the search, and two are lost.
4. The editor tries again. Now the first pieces are in the search two times.
5. A queue ends this. Your site saves a job, and answers at once. A worker does the slow part later.
6. In this video, you see who gets a job, what a crash does, and where a broken file goes.

### 2. Too much work in one request

**Picture:** The issue on GitHub, and the code of the upload: four things, one after the other, while the editor waits.

1. Olivia is the developer of this help site, and the broken upload is now an issue on GitHub.
2. In one request, her code saves the file, cuts it, calls the model, and writes the result.
3. The model makes a vector for each piece, a list of numbers that the search can compare.
4. This way from a file to the search has a name: ingest.
5. The slow part is the model. And the editor must wait for all of it, with an open connection.

### 3. Save the page and a job

**Picture:** One glass box with two blocks in it: the file and the job. Both go in, or none.

1. So Olivia cuts the request into two parts. The first part is fast.
2. It saves the file, and it writes one job into a table: please do the work for this file.
3. Both go into the database in one transaction. So both are there, or none of them.
4. Then the site answers: saved. The editor can go.
5. The second part comes later. A worker, a separate program, reads the table and does the slow work.

### 4. A mail room with tickets

**Picture:** A mail room with a front desk, a rail with tickets, a clerk at a table, and a shelf for the manager.

1. A mail room works in this way. The front desk takes a parcel, and hangs a ticket on a rail.
2. The visitor can go. Later, a clerk takes one ticket, and does the work with this parcel.
3. Does the clerk go home sick? The ticket goes back to the rail, and the next clerk takes it.
4. Does a parcel have no address? After some tries, it goes on a shelf for the manager.
5. The parcel is your file, the ticket is the job, and the clerk is the worker.

### 5. Two workers, one job

**Picture:** Two blocks, the workers, reach for the same job. Then a glass lock stands over the job, and the second worker takes the next one.

1. With many files, you start more than one worker. And here comes the first trap.
2. Two workers look into the table at the same moment. Both read the same job, and both start it.
3. In our test with two hundred jobs, one hundred sixty-nine of them ran more than one time.
4. The repair is one line in the database query. It finds a job and locks it in one step.
5. The next worker skips a locked job. In the same test, each job ran exactly one time.

### 6. A job is only lent

**Picture:** A clock over the job: thirty seconds. The worker is gone, and the job comes back to the belt.

1. What happens to a job when its worker stops in the middle?
2. The worker gets the job only for a limited time, here thirty seconds. This is called a lease.
3. In this time, no other worker sees the job.
4. After the work, it deletes the job. If it stops too early, the time ends, and the job comes back.
5. So no job gets lost. But the lease must be longer than the work for your slowest file.

### 7. The same job runs two times

**Picture:** Three blocks in the search. The worker stops, the job comes back, and now six blocks stand there.

1. A job that comes back has a price. Olivia stops a worker at the worst moment.
2. It saved the three pieces of the page. But it did not delete the job yet.
3. After the lease, a second worker does all of it again, and it adds three more rows.
4. Now the search has six pieces. The same one stands at place one and at place two.
5. A useful piece falls out of the first three. And the database shows no error.

### 8. Make the second run harmless

**Picture:** The three blocks get names. The second run finds the same names and lands on the same places. Three stay three.

1. You cannot stop a second run. So make it harmless.
2. Each piece gets a fixed name, made from its file and its place in the file.
3. The second run makes the same names. For a name that is there, the database replaces the row.
4. Then three pieces stay three, after one run and after ten.
5. Two edits make two jobs for one page. So each job has a version, and the old one writes nothing.

### 9. Where a broken file goes

**Picture:** The real output: one file fails three times, and another file goes in between.

1. The next file is broken. The worker cannot read one character in it.
2. Some errors go away, for example when the model restarts. Then a second try helps. This one stays.
3. So Olivia sets a limit. The worker waits two seconds, then four, and tries again.
4. After the third try, the job goes to a separate table, with the text of the error.
5. This is a dead letter queue. The other files go on, and a person looks at the broken one.

### 10. Copies push good pages out

**Picture:** Four brands with the same page. Three blocks fill the first three places. Then one stays, and the others get a link.

1. All files are in now. But some searches get worse, and again, no error comes.
2. Four brands upload nearly the same page. Now three copies fill the first three places.
3. So the worker compares each new piece with the old ones. A near copy gets only a link.
4. But look at these two texts: you can cancel, you cannot cancel. Only one word is different.
5. So the worker also compares numbers, and words such as not. If they differ, both texts stay.

### 11. A test that stops the worker

**Picture:** The test in the editor, the two results in the terminal, and the pull request.

1. How does Olivia know that all of this works? She writes a test that breaks it.
2. The test saves the pieces, and stops before the job is deleted. Then a second worker runs.
3. With the old code, the result is six pieces. With the fixed names, it is three.
4. A teammate reads the pull request and says yes, and the issue is closed.
5. On the live site, she watches the age of the oldest job. If it grows, the workers are too slow.

### 12. The same parts in the cloud

**Picture:** Three rows: the queue, the worker, the shelf, each with its name at Amazon. Then a Kafka line with one bad record.

1. Your company has no job table? The same parts have other names in the cloud.
2. At Amazon, a file lands in a bucket, a queue holds the job, and a small function is the worker.
3. The lease and the dead letter queue are settings there.
4. Kafka is a long list, and a reader keeps one position in it. So it cannot leave one record open.
5. So your code writes a bad record to another list first, and then goes on.

### 13. When do you need a queue?

**Picture:** A list that fills row by row: the work at the left, the way at the right.

1. Does the work take longer than a user waits, about one second? Then use a queue.
2. Do your files and your data live in Postgres? One more table is enough to start.
3. Do other teams need the same events, or are the files many? Then take a cloud queue or Kafka.
4. Ten files, one time, by hand? A small script is enough.

### 14. Dos and don’ts

**Picture:** Two columns that fill row by row, four rules in each, each with its reason.

1. Do save the file and the job together.
2. Do give each piece a fixed name.
3. Do set a limit of tries, and keep the error.
4. Do look at the age of the oldest job.
5. Do not delete the job before the work is done.
6. Do not trust that a job comes only one time.
7. Do not start more and more workers. They all call the same model.
8. And do not merge two texts only because they look the same.

### 15. The whole path, and your turn

**Picture:** The path as blocks: upload, queue, worker, search, and the shelf below. Then a sheet with three tasks.

1. Look at the whole path one more time.
2. The upload saves the file and a job, and answers at once.
3. A worker gets the job for a limited time, and writes the pieces with fixed names.
4. A lost worker gives the job back, and a broken file goes to the side.
5. Now find one slow request in your own project.
6. Write down what happens when it stops in the middle.
7. Then run the same work two times, and count the rows.
