<p align="center"><img src="icon.png" width="128" alt="Altar"></p>

<h1 align="center">Altar</h1>

<p align="center">You write the header. The model writes the body.<br>
An <a href="https://odok.ai">Odokai</a> app, written in <a href="https://github.com/helloodokai/vow">Vow</a>.</p>

<p align="center"><a href="https://helloodokai.github.io/altar/">helloodokai.github.io/altar</a></p>

---

Altar is an editor for Vow where you only write function headers: the fn line, what it may touch (`uses`),
and what it promises (`requires`, `ensures`, `example`). A model of your choice writes the bodies, and
`vowc check` and `vowc test` hold every one to its header.

- **New project**: say what you are building. The model plans the files and every function's contract,
  and `vowc check` checks the plan before you see it: contracts that don't compile go back to the model.
  You review the files, the contracts and the policy in plain words; nothing is written until you create it.
  The contracts are committed first, then the model writes the bodies, `main` last, with a second pass for any body that needed a function not yet written.
  A contract too loose to hold any body (an `ensures` that only bounds the result) is handed back to you
  rather than retried. The project gets an `AGENTS.md`, so any agent that opens it later knows Vow.
- **Review**: everything that changed since the last commit, one function at a time, contracts first. A changed
  contract changes what was agreed, so it's shown apart from a body the model wrote or rewrote under the same
  contract. Each card says what the function may do, whether its tests pass (or that it has none), and shows the diff.
- **Headers**: as you pause, the model suggests the clause that would hold the body tightest; Tab takes it.
  Beside the header: what the function may do in plain English, its promises, and how many deliberate
  changes to the body its tests would catch.
- **Bodies**: "Write the bodies" asks the model for each function still marked `panic("not written yet")`,
  then runs `vowc check`, `vowc fix` and `vowc test`. A failed try goes back with its body, its own failing
  examples, and the exact signature of any library call or struct it got wrong. Up to four tries; a body that
  never passes is taken back out, so your file is never left broken.
- **Describe**: say what a file should do in plain words (⌘K); the model drafts the headers, you keep the ones
  you want, and it writes the bodies.
- **Policy**: what the whole program may ever do, in plain words (`vow.policy` next to `main.vow`). Start from
  what the code does now, remove what it shouldn't, and see every place that needs more, with a one-click allow.
  vowc holds every function to it, whoever wrote the body, and the built program runs in a sandbox made from it.
- **Bench**: how well does a model write your code? Each passing body is taken out of a copy of the project and
  the model writes it again to the same header. Your files aren't touched.
- **Training data**: optionally, every body that passes is kept with its header, the file it was written in and
  the attempts that failed, in `~/.altar-corpus.jsonl`, to train smaller models on Vow.
- **Git and GitHub**: start a branch, commit (the message is written from what changed in power), push and
  open a pull request whose body is `vowc review --base`. Checks and review comments come back into the app,
  each comment on the function it's about. Publish a project that isn't on GitHub yet as a private or public repository,
  and merge a pull request once its checks pass.
- **Writing in the background**: the model's reply streams into the page as it writes, and failed tries show
  their full errors and the body that was tried. The rest of the app stays usable meanwhile.
- **Run**: builds the app and starts it (a desktop window when it has a `ui/` folder), shows what it prints and
  opens the address a server prints. When it crashes, Altar opens the function at the line it stopped on and the
  model can fix it, adding an example that repeats the crash. Saving restarts it.
- **Tests**: each function's examples pass or fail next to its name and under the editor; click one to go to it.
- **Map**: where the program reaches outside itself (database, network, models, files) and the path from main to each.
- **Find your way**: search the project (⌘⇧F), ⌘-click a name to go to it, and see what each function calls and
  what calls it.
- **Undo agent work**: Altar keeps the project's Vow files before every model run; put any of them back.
- **Ask for a change**: say what should change. The model plans it as contracts (new functions, changed headers, anything it takes out, and the policy if it must allow more), which must compile before you see them. You read the plan, then the bodies are written against it and the page is brought up to date.
- **Review by contract**: Review compares the project with the last commit or any checkpoint, contracts first, and says what each changed contract means: an effect it may now use, examples or ensures taken out, a new requires on callers, a changed signature, a new function nothing tests, a policy that allows more. Page changes show too.
- **Ship it**: the model draws the app's icon as SVG. You see it as an app icon at real sizes, say what to change, and it redraws; the one you keep becomes icon.png. Build the release for this computer, and add a GitHub workflow that builds it for macOS, Linux and Windows from a version tag, then commit, tag and release in one click.
- **The page**: start a project **with a window** (the default) and its plan treats main.vow's pub functions as the page's API, with no `fn main`; once the bodies pass, the model writes the page. Or give an existing app a window (a React and TypeScript page in `ui/`). Pages are built in parts: one component per file in `ui/src/components`, with `App.tsx` only putting them together, and a change request updates only the parts it touches. Edit any file with a live `vowc check` that includes TypeScript's types. Needs vowc 0.59 or later, and npm for the page's packages.
- **Line numbers**: the editors show them, as the file's own lines, so they match what vowc reports.
- **Panes**: drag either pane's edge to size it, or drag it shut; double-click the edge for the usual size. ⌘B and ⌥⌘B (or the two buttons top right) show and hide them, and the left pane's sections fold. Altar remembers the layout.
- **Go to anything** (⌘P): a function, a file or an action, by a few of its letters.
- **Where it stands**: a project opens on what's left before the app works, file by file: bodies to write, code that doesn't compile, failing tests, a page that doesn't compile, and headers that need you. The pill in the top bar keeps the count. **Make it work** writes and fixes in rounds while the list gets shorter, helpers before the functions that call them, then the page. When a round gets nowhere the model debugs the stuck function, fixes the function really at fault if that's another one, and tries again. Only what it can't solve comes to you, as a question in Where it stands: an answer about a header becomes a planned change you read before it's made. A checkpoint comes first.
- **A window**: an app with a window but no page yet shows up in Where it stands, and Make it work (or the window button in the rail) builds the page in React from main.vow's functions.
- **Recent projects**: the welcome screen lists them, and Open… shows them above Choose a folder. A project is just its folder.
- **Snappy**: vowc's answers are kept until the code changes, so moving between files runs nothing again.
- **Commentary**: a bar along the bottom says what Altar and the model are doing right now: which body is being written, each try that didn't pass and why, builds, runs, installs. Click it for everything so far.
- **Actions**: their own rail down the left edge, each named on hover.
- **Packages**: an app with a window lists its page's npm packages in the left pane. Type a name (`chart.js`, `@tanstack/react-query@5`) to install one, or hover one and press × to take it out. When the model writes the page it can ask for a package too, and Altar installs it before checking. Only registry packages by name: no paths, URLs or git sources.
- **Models**: Anthropic, OpenAI, Ollama on your own computer, or Ollama Cloud. Keys go in the system keychain.

## Safety

- Altar changes only `.vow` files inside the project you open, only when you save or ask for bodies. Every
  path the page sends is checked: relative, no `..`, ending in `.vow`.
- GitHub goes through the `gh` program, signed in by you: Altar never holds a GitHub token.
- Model keys stay in the macOS Keychain, Windows Credential Manager or Linux Secret Service, and never
  reach the page.
- Altar's own effects are in its headers: `vowc review main.vow` shows every function that runs a program,
  calls a model or writes a file.

## Install

On a Mac (Apple silicon) or Linux (x86_64):

```sh
curl -fsSL https://raw.githubusercontent.com/helloodokai/altar/main/install.sh | sh
```

On Windows, download `Altar-windows-x86_64.zip` from the [latest release](https://github.com/helloodokai/altar/releases/latest),
unzip it and run `Altar.exe`. Altar needs `vowc` on your PATH (or its path in Settings), and `gh` for pull requests.

Altar checks for a new version when it opens and says so in the top bar; one click installs it and reopens.
Settings also has "Check for updates". Releases are made by pushing a tag `vX.Y.Z` that matches `version()` in `update.vow`.

## Build it

```sh
git clone https://github.com/helloodokai/altar && cd altar
git clone https://github.com/helloodokai/vow ../vow && git -C ../vow checkout "$(cat VOW_REF)"
../vow/bin/vowc test main.vow
../vow/bin/vowc run main.vow --app                       # open it
../vow/bin/vowc build main.vow --app --release -o Altar.app   # keep it
```

For pull requests, install [GitHub's gh](https://cli.github.com) and run `gh auth login` once. For a local
model, install [Ollama](https://ollama.com) and pull one, for example `ollama pull qwen3-coder`.

## The code

- `parts.vow`: reads a Vow file as headers and bodies, without the compiler. All pure.
- `reading.vow`: reads what vowc, git and gh print. All pure.
- `project.vow`: reads a planned project out of the model's reply and checks project names. All pure.
- `policy.vow`: reads and writes `vow.policy`, in plain words. All pure.
- `forge.vow`: drafting headers, taking functions out, the training record. All pure.
- `review.vow`: what changed in a file, function by function, and line diffs. All pure.
- `running.vow`: reads a crash out of what the app printed, vowc test results, the project's map and search hits. All pure.
- `change.vow`: lays a model's planned change over a file (headers in, bodies stubbed, removals out) and says what each changed contract or policy means for review. All pure.
- `ship.vow`: the icon's SVG (taken from a reply, and only if it is just a picture), the app's name, versions and the release workflow it writes. All pure.
- `update.vow`: Altar's version and how to compare it with a release. All pure.
- `main.vow`: the functions the page calls (settings, files, the model, git and GitHub).
- `ui/index.html`: the window.
- `docs/`: the site.
