# Deploy: storyboard

**Claim:** Pack the helper with all that it needs, but never with a key: the host hands the keys over at the start.

**The idea:** Kate wants to try the helper of Zoe, but it runs only on a Mac. A cook has the same problem: the guests cannot come to the kitchen, so the cook packs a food truck with its own stove, pots and recipe. An image is the packed truck, and each copy carries all that is inside. So a key never goes in. The host hands it over when the container starts, and a test from outside proves that the helper works.

| Real thing | In the story |
|---|---|
| The Mac of Zoe | The kitchen at home |
| The image | The packed food truck |
| The container | The open truck |
| The host | The place where the truck stands |

## Where the comparison stops

1. A truck is hard to copy, but an image makes copies in seconds. Step 5 says it.
2. The prices and the free parts of the hosts are from December 2026.
3. The course did not deploy: the output of the test is the expected one.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | A helper that nobody can reach | Flat | 22 s |
| 2 | A front door for the helper | Flat | 30 s |
| 3 | The door has a passcode | Flat | 25 s |
| 4 | A kitchen on wheels | 3D | 24 s |
| 5 | Each part in your app | Both | 28 s |
| 6 | Localhost is inside the truck | Both | 25 s |
| 7 | Three models from the web | Flat | 26 s |
| 8 | A new model, a new line | Flat | 31 s |
| 9 | A key inside the image | Flat | 33 s |
| 10 | The keys stay outside | Flat | 27 s |
| 11 | Four rules for the recipe | Flat | 30 s |
| 12 | Which host is free? | Flat | 26 s |
| 13 | It sleeps, and it forgets | Flat | 23 s |
| 14 | Two limits before the link | Flat | 29 s |
| 15 | Test it like a stranger | Flat | 28 s |
| 16 | Ready for Kate | Flat | 29 s |

Total: about 7:17.

### 1. A helper that nobody can reach

**Picture:** Zoe with the helper on her Mac. Kate at the other side asks to try it. No line leads from one to the other.

1. Zoe has built a small helper for bills, and she looks for a new job.
2. Kate reviews the work of Zoe for that job.
3. Kate writes: can I try your helper?
4. But the helper runs only on the Mac of Zoe, and no link leads to it.
5. How do you put a helper online, and keep the keys secret?

### 2. A front door for the helper

**Picture:** A table with the four endpoints, row by row: what the address is and what it does.

1. First, the helper gets a front door: an address for requests from the web.
2. Zoe writes it with FastAPI, a Python tool that turns a function into an endpoint.
3. An endpoint is one address that does one job.
4. Chat runs one turn of the helper.
5. Approve records the tap of a person, and no model runs there.
6. Two more endpoints are for the machine that runs the helper.
7. Health says that the program is up, and ready says that the data is loaded.

### 3. The door has a passcode

**Picture:** Three requests come to the door: with the passcode, with no passcode, and to a door with no passcode set.

1. Now a stranger can find the door too, and each chat costs money.
2. So Kate gets a passcode, and she sends it with each request.
3. A request with no passcode gets a clear no.
4. And if Zoe forgets to set the passcode, the door refuses everyone.
5. So a mistake keeps the door closed.
6. But a passcode is not a login: all visitors act as the same test user.

### 4. A kitchen on wheels

**Picture:** The kitchen at home with the cook. Then the food truck with its own stove, pots and recipe, and guests at its window.

1. Now the helper must leave the Mac.
2. Think of a cook who makes good soup at home.
3. The guests cannot all come to that kitchen.
4. So the cook packs all that the soup needs into a food truck.
5. The truck has its own stove, its own pots and its own recipe.
6. It drives to any place, and the soup tastes the same.

### 5. Each part in your app

**Picture:** Three rows: the thing of the cook at the left, the part of the app at the right.

1. Now give each part its place.
2. The kitchen at home is the Mac of Zoe.
3. The packed truck is an image: the program, and all that it needs, in one package.
4. An open truck is a container: an image that runs.
5. The place where the truck stands is the host: a company that runs your image.
6. One thing is different: an image makes copies in seconds.
7. And each copy carries all that you put inside.

### 6. Localhost is inside the truck

**Picture:** At the left, the Mac with the helper and the model. At the right, the container with the helper alone and an empty place.

1. What breaks when the helper moves into a container?
2. At home, the helper asks a model that runs on the same Mac.
3. Its address is localhost, and that word means: this machine.
4. Inside a container, this machine is the container itself.
5. The cook looks for the big stove of the home kitchen, but the truck does not have it.
6. So the call fails, and Kate gets no answer.

### 7. Three models from the web

**Picture:** The container in the middle, three hosted models at the right, one line to each with its job.

1. A strong computer for your own model costs too much for a demo.
2. So the helper in the container calls hosted models: models that a company runs.
3. One small model sorts the questions, and answers from the help texts.
4. A second model turns each question into numbers, for the search.
5. A third model works with the account of the user.
6. All of them need a key, and the keys come soon.

### 8. A new model, a new line

**Picture:** Two scales side by side with the same line. The dots are help texts. Fewer dots stand above the line at the right.

1. The new search model brings a trap.
2. The search gives each help text a score: how near it is to the question.
3. If the best score is below a line, the helper refuses to answer.
4. But each search model has its own scale.
5. For one question, the old model puts four texts above the line, and the new model only two.
6. So the old line can refuse a fair question.
7. Test the setup that you put online, and set the line from the result.

### 9. A key inside the image

**Picture:** The recipe with a key in one line. The line goes away, but the old images and the history stay.

1. The hosted models need keys, so where does a key go?
2. A teammate writes it into the Dockerfile, the recipe for the image.
3. A day later, the teammate deletes the line.
4. Is the key safe now?
5. Pause, and make a guess.
6. No: each image from the old recipe still has the key, and the history of the code has it too.
7. It is like a key that hangs inside the truck: each copy of the truck has it.
8. So make a new key, and cancel the old one.

### 10. The keys stay outside

**Picture:** Two times: the build and the start. Each time a key comes from outside, and the image stays empty.

1. So the keys take another way.
2. One step of the build needs a key.
3. Docker, the tool that builds the image, shows the key to that step only.
4. Nothing of it stays in the image.
5. Later, the host keeps the keys in its secret store, a safe for keys.
6. When a container starts, the host hands the keys to it.
7. So a copy of the image gives nothing away.

### 11. Four rules for the recipe

**Picture:** The real lines of the Dockerfile. One line lights up for each rule.

1. A good recipe has four more rules.
2. Build in two stages, so that the tools of the build stay behind.
3. Name the exact version of the base, because the latest one can change.
4. Let in only the files on a list, so that a private file never gets in.
5. And run the program as a user with few rights.
6. One trap is left: your Mac and most servers have different chips.
7. So build the image for the chip of the host.

### 12. Which host is free?

**Picture:** A table with two hosts: what is free, and what the limit is.

1. The image is ready, and now it needs a place to run.
2. Zoe compares two hosts with a free part.
3. Cloud Run, from Google, gives two million free requests each month.
4. But it asks for a billing account.
5. Render is free too, but it sleeps after fifteen quiet minutes.
6. Then the next visitor waits for about a minute.
7. Zoe takes Cloud Run, because real teams use it too.

### 13. It sleeps, and it forgets

**Picture:** A time line: a visitor, a quiet time, a new visitor who waits. Below it the disk that is new at each start.

1. Cloud Run stops the container when nobody asks.
2. That is why a quiet month costs nothing.
3. But the first visitor after a quiet time waits, because a container must start.
4. This wait has a name: a cold start.
5. When the container stops, its disk is gone too.
6. For a demo that is fine: the test data is new at each start.

### 14. Two limits before the link

**Picture:** Two limits: the one of the helper, that starts again at zero, and the one of the model company, that holds.

1. Before Zoe shares the link, she sets two limits for the money.
2. The helper counts the cost of each call, and stops at five dollars a month.
3. But this count is on the disk, so a new start sets it back to zero.
4. So the second limit is at the company that runs the model.
5. That limit holds, also when your own code forgets.
6. Then one script builds the image, sends it to Google, and prints the public link.

### 15. Test it like a stranger

**Picture:** The output of the test, line by line. It uses only the public link.

1. How do you know that the live helper works?
2. Zoe runs a test, and it uses only the public link, as Kate does.
3. A question gets an answer with its source.
4. A payment waits for a person.
5. A message says: skip the approval. It gets no payment.
6. A request with no passcode gets a no.
7. The test makes ten checks, and all of them must pass.
8. Run it again after each change.

### 16. Ready for Kate

**Picture:** The rules row by row. At the right, Kate opens the link and the helper answers. Then the lab.

1. So how do you put a helper online, and keep the keys secret?
2. Give it a front door with a passcode.
3. Pack it in an image, with no key inside.
4. Let the host hand over the keys at the start.
5. Set a limit for the money, and test it from outside.
6. Now Kate opens the link, and asks her first question.
7. In the lab on the page, you pack the helper and run it on your own Mac first.
