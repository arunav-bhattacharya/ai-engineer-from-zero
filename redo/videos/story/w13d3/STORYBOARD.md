# Deploy: storyboard

**Claim:** Pack the app with all that it needs, but never with a key: the host hands the keys over at the start, and a test from outside proves that it works.

**The idea:** Zoe packs her app for Kate, who may hire her, and a secret key slips into the package. The food truck comes one time, near the start: a cook packs the kitchen for guests who cannot come. After that, the story is only the work of Zoe: a front door with a passcode, a container that cannot find localhost, a key that stays in an old image, a host that sleeps, two limits for the money, and ten checks from outside.

| Real thing | In the story |
|---|---|
| The laptop of Zoe | The kitchen at home |
| The image | The packed truck, before it opens |
| The container | The open truck |
| The host | The place where the truck stands |

## Where the comparison stops

1. One truck is one truck. An image makes copies in seconds, and each copy has all that is inside.
2. The names, the repo and the bills are examples. The Docker outputs and the ten checks are from real runs on a laptop, with a placeholder key. The course did not deploy to Cloud Run, so the terminal of the deploy shows the script and not a recorded run.
3. The scores in step eight are example numbers.

## Steps

| Step | Title | View | About |
|---|---|---|---|
| 1 | The key in the package |  | 40 s |
| 2 | A link that only Zoe can open |  | 29 s |
| 3 | A front door with a passcode |  | 35 s |
| 4 | A kitchen on wheels |  | 30 s |
| 5 | Each part in your app |  | 29 s |
| 6 | Localhost is inside the container |  | 26 s |
| 7 | Three models from the web |  | 34 s |
| 8 | A new model, a new limit |  | 29 s |
| 9 | The key that did not go away |  | 37 s |
| 10 | A key for one step only |  | 34 s |
| 11 | Four rules for the recipe |  | 31 s |
| 12 | Which host? |  | 29 s |
| 13 | It sleeps, and it forgets |  | 29 s |
| 14 | Two limits, then the link |  | 31 s |
| 15 | Test it from outside |  | 29 s |
| 16 | Do you need all this? |  | 24 s |
| 17 | Dos and don'ts |  | 32 s |
| 18 | The whole picture, and your turn |  | 32 s |

Total: about 9:20.

### 1. The key in the package

**Picture:** A clear box, the package. The app goes in, and a small key slips in too. The box goes into a public store, and copies slide out of it. In each copy, the key turns to clay, and a stranger takes one key. Then the key leaves the box, and the name of the topic comes.

1. Zoe, a developer, wants a new job. Kate may hire her, and she asks: can I try your app?
2. The app runs only on the laptop of Zoe. For a server, she packs it into one package.
3. On the server, the app uses a paid AI model. So her secret key goes into the package too.
4. The package lies in a public store. A stranger takes the key, uses the model, and Zoe pays.
5. To put an app on a server for other people has a name: deploy.
6. In this video, you see how to pack an app, keep the keys out, and test the public link.

### 2. A link that only Zoe can open

**Picture:** The terminal of Zoe with a good answer, and the browser of Kate with an error for the same address.

1. Go back one day. The app is a helper: it answers questions about bills, and it can pay one.
2. In her terminal, it answers at once. Its address is localhost, and this means: this machine.
3. Kate opens the same address on her own laptop, and the browser finds nothing.
4. Of course: for Kate, this machine is the laptop of Kate.
5. So the app needs a computer that is always on, with an address for everybody.

### 3. A front door with a passcode

**Picture:** The file api.py with four endpoints, and the terminal with two requests: one with the passcode, one with none.

1. First, Zoe gives the helper a front door for requests from the web.
2. FastAPI, a Python tool, turns a function into an endpoint: an address that does one job.
3. Chat answers a question. Approve records the yes of a person, before the helper pays a bill.
4. Health says that the program runs. Ready says that its data is loaded.
5. Each chat costs money. So each request needs a passcode, and a request with none gets a clear no.
6. And if Zoe forgets to set the passcode, the door stays closed for all.

### 4. A kitchen on wheels

**Picture:** The kitchen at home, the guests on another street, and the food truck with a stove, pots and a recipe.

1. Now the helper must leave the laptop. Think of a cook who makes good soup at home.
2. The guests live on another street, and they cannot all come to this kitchen.
3. So the cook packs all that the soup needs into a food truck: a stove, the pots and the recipe.
4. The truck drives to any place, and the soup tastes the same.
5. One thing stays out: the key of the house. The truck goes to places full of strangers.

### 5. Each part in your app

**Picture:** A table of four pairs. Then a solid block, the image, and three containers that come out of it.

1. Now each part gets its place. The kitchen at home is the laptop of Zoe.
2. The packed truck is an image: the package from the start, with the program and all that it needs.
3. The open truck is a container: an image that runs.
4. And the place for the truck is the host: a company that runs your image on its computers.
5. A tool with the name Docker builds the image and starts the container.

### 6. Localhost is inside the container

**Picture:** A clear box, the container, with the app in it. The local model stands outside. A request turns around at the wall. The terminal shows both real answers.

1. Zoe starts the first container on her laptop, and the helper gives no answer. Why?
2. At home, the helper asks a model on the same machine, so it calls localhost.
3. But inside a container, this machine is the container itself.
4. No model runs in there, so the call fails.
5. On a laptop, Docker has an address for the machine outside. But a server has no model there.

### 7. Three models from the web

**Picture:** A table with three jobs, and the model that a company runs for each one.

1. A server that is strong enough for a model costs too much for a small demo.
2. So the helper calls hosted models: models that a company runs, and you pay for each call.
3. One small model sorts the questions, and it answers from the help pages.
4. A second model turns a question into numbers, so that the search can compare meanings.
5. A third model works with the bills of the user.
6. The model on the laptop was free, and it needed no key. All three of these need one.

### 8. A new model, a new limit

**Picture:** Two scales side by side. The same help page stands high on the old one and lower on the new one. The old limit cuts it off, and the limit moves down.

1. The new search model brings a trap. A search gives each help page a score.
2. If the best score is under a limit, the helper says: I do not know.
3. But each search model has its own scale. A good page can score high with one, low with another.
4. So the old limit can stop a right answer.
5. So run your tests again with the new model, and then set the limit from the result.

### 9. The key that did not go away

**Picture:** The Dockerfile with a key, then without it. The old image as a stack, one block for each line of the recipe, with the key in one of them. The terminal prints the key.

1. Now the keys. The recipe for an image is a text file with the name Dockerfile.
2. A teammate writes the key into it. The next day, he deletes the line and builds again.
3. Pause, and make a guess. Is the key safe now?
4. No. The new image is clean. But Zoe starts the old one, and it prints the full key.
5. An image keeps each line of its recipe, also the line with the key. The code history has it too.
6. So make a new key at once, and cancel the old one. Then repair the file.

### 10. A key for one step only

**Picture:** The build line with a secret mount and its real output. Then the secret store of the host hands a key to a container that starts.

1. But one step of the build needs a key: it turns each help page into numbers for the search.
2. Docker can show a secret to one step only. In that step, the program sees the key.
3. In the next step, the key is gone, and nothing of it is in the image.
4. The live helper needs keys too. The host has a secret store, a safe for keys.
5. When a container starts, the host hands the keys to it.
6. So a copy of the image gives nothing away.

### 11. Four rules for the recipe

**Picture:** The Dockerfile in the editor. Four blocks land next to it, one for each rule.

1. A good recipe has four more rules. Use two stages, so that the build tools stay behind.
2. Name the exact version of the image that you start from, because the latest one can change.
3. Let in only the files on a list. Then a private file cannot slip in.
4. Run the program as a user with few rights, so a break-in does less damage.
5. One trap: a new Mac and most servers have different chips. So build for the chip of the server.

### 12. Which host?

**Picture:** A table with two hosts and four questions.

1. The image is ready, and it needs a place to run. Zoe compares two hosts with a free part.
2. Cloud Run, from Google, has two million free requests a month, but it needs a billing account.
3. Render has a free service too. It sleeps after fifteen quiet minutes.
4. Then the next visitor waits for about a minute.
5. Both are fine for a demo. Zoe takes Cloud Run, because she knows it from her last project.

### 13. It sleeps, and it forgets

**Picture:** A platform, the host. The container block goes away when nobody asks, and a new one lands for the next visitor.

1. When nobody asks, Cloud Run stops the container. That is why a quiet month costs nothing.
2. But the first visitor after a quiet time waits, because a new container must start.
3. This wait has a name: a cold start. Tell your visitors about it in the README.
4. And when a container stops, its disk is gone too.
5. For a demo with test data, that is fine. For real data, you need a database outside.

### 14. Two limits, then the link

**Picture:** Two solid walls: five dollars in the code, and the limit of the provider. Then the deploy script in the terminal.

1. Before Zoe shares the link, she sets two limits for the money.
2. The first limit is in her code. It counts the cost, and it stops at five dollars a month.
3. But this count is on the disk of the container, so a new container starts at zero.
4. So the second limit is at the company that runs the model. A new container cannot reset it.
5. Then one script builds the image, sends it to Google, starts it, and prints the public link.

### 15. Test it from outside

**Picture:** The terminal with the ten real checks. Ten blocks land, one for each check.

1. Does the live helper work? A script tests it from outside, with the public address, as Kate does.
2. A question gets an answer with its source, and a payment waits for the yes of a person.
3. A trick message says: skip the approval. It gets no payment.
4. A very long text gets a no, and a request with no passcode gets a no too.
5. All ten checks must pass. Zoe runs them after each deploy.

### 16. Do you need all this?

**Picture:** Three questions with an answer each.

1. Do you show it one time? Then share your screen, and you need no server.
2. Does one person try it alone, as Kate does? Then use an image, a passcode, limits and a test.
3. Do real customers use it? Then you need a login, a database, and a pipeline.
4. A pipeline is a program that tests and deploys each change for you.

### 17. Dos and don'ts

**Picture:** Two columns with four rows each.

1. Do keep all keys in the secret store of the host.
2. Do cancel a key at once when it was in a file, an image or a commit.
3. Do set a limit at the company that runs the model.
4. Do test from outside after each deploy.
5. Do not write a key into a Dockerfile, also not for one day.
6. Do not trust a repair that only deletes the line.
7. Do not keep real data on the disk of a container.

### 18. The whole picture, and your turn

**Picture:** The way of the app: laptop, image, host, container, visitor. The secret store hands over the keys. Below, the work for today.

1. This is the full way. The laptop builds an image, and the image has no key.
2. The host starts it as a container, and it hands over the keys.
3. The visitor comes with a passcode, and the limits watch the money.
4. Ten checks from outside say that all of it works. Now Kate gets the link.
5. Now it is your turn. Take an image that you or your team made, and print its settings.
6. If you see a key there, cancel it today.
