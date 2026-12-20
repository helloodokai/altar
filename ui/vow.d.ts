// ui/vow.d.ts: written by vowc from main.vow each time it checks, builds or runs it. Do not edit.

declare namespace Vow {
  interface Attempt {
    body: string;
    why: string;
  }
  /**
   * A place the code needs more than the policy allows, from vowc check.
   */
  interface Breach {
    file: string;
    line: number;
    need: string;
    msg: string;
  }
  /**
   * What a release build did: the app or program it made (in the project's release folder) and what vowc said.
   */
  interface Built {
    ok: boolean;
    path: string;
    log: string;
  }
  /**
   * A change the model proposes, contract first: every file it touches as it would be, the policy if that must
   * change ("" if not), and what changed, function by function, for the person to read before any body is written.
   */
  interface ChangePlan {
    files: Vow.DraftFile[];
    policy: string;
    changes: Vow.Changed[];
    problems: string[];
    why: string;
  }
  interface Changed {
    file: string;
    change: Vow.FnChange;
    may: string;
    tests: string;
    header_diff: Vow.DiffLine[];
    body_diff: Vow.DiffLine[];
    flags: string[];
  }
  interface Check {
    name: string;
    state: string;
  }
  interface Checkpoint {
    id: string;
    label: string;
    when: string;
  }
  interface Comment {
    file: string;
    fn_name: string;
    who: string;
    body: string;
  }
  /**
   * Where the running app stopped: the file and line of the panic and its message; file is "" if it did not.
   */
  interface Crash {
    file: string;
    line: number;
    msg: string;
  }
  /**
   * One line of a diff: op is " " (kept), "+" (added) or "-" (taken out).
   */
  interface DiffLine {
    op: string;
    text: string;
  }
  /**
   * What vowc says about a function as it is being edited, before it is saved.
   */
  interface Draft {
    problems: Vow.Problem[];
    text: string;
  }
  interface DraftFile {
    rel: string;
    text: string;
  }
  /**
   * What is left between the project and an app that works, every file: bodies to write, code that doesn't
   * compile, examples that fail. Empty when the project is done. With it, each file's test marks, from the same runs.
   */
  interface FileMarks {
    file: string;
    marks: Vow.Mark[];
  }
  interface Fn {
    name: string;
    header: string;
    body: string;
    may: string;
    line: number;
    first: number;
    unwritten: boolean;
    n_requires: number;
    n_ensures: number;
    n_examples: number;
  }
  /**
   * kind is "new", "contract" (the header changed), "body" (only the body changed) or "removed".
   */
  interface FnChange {
    name: string;
    kind: string;
    old_header: string;
    header: string;
    old_body: string;
    body: string;
  }
  interface Git {
    repo: boolean;
    branch: string;
    base: string;
    changed: number;
    power: string[];
    message: string;
  }
  /**
   * What the model found when a body wouldn't come: what is really in the way, what it will try next on its own
   * ("" when it can't see a way), another function whose body is what really fails ("" when it is this one),
   * and what it needs the person to answer or decide ("" when it needs nothing).
   */
  interface Help {
    stuck: string;
    plan: string;
    blocker: string;
    ask: string;
  }
  /**
   * One line of a file that holds what was searched for, and the function it is in ("" if none).
   */
  interface Hit {
    file: string;
    line: number;
    text: string;
    fn_name: string;
  }
  /**
   * The project on GitHub, through the gh program: slower to ask than git, so the page asks less often.
   */
  interface Hub {
    gh: boolean;
    remote: boolean;
    pr_url: string;
    pr_title: string;
    checks: Vow.Check[];
    comments: Vow.Comment[];
  }
  interface Keys {
    anthropic: boolean;
    openai: boolean;
    ollama_cloud: boolean;
  }
  /**
   * One line of vowc test: which function it is about, whether it passed, its line and what it says.
   */
  interface Mark {
    name: string;
    ok: boolean;
    line: number;
    text: string;
  }
  /**
   * One function of the project: where it is, the effects its header names, and the names it calls.
   */
  interface Node {
    file: string;
    name: string;
    line: number;
    effects: string;
    calls: string[];
  }
  /**
   * What npm said, and whether it worked.
   */
  interface Npm {
    ok: boolean;
    log: string;
  }
  interface Overview {
    todos: Vow.Todo[];
    tests: Vow.FileMarks[];
  }
  interface Package {
    name: string;
    version: string;
    dev: boolean;
  }
  /**
   * What the model drafted for the page, as files, and what vowc (and tsc) say about them together.
   */
  interface PageDraft {
    files: Vow.DraftFile[];
    problems: Vow.Problem[];
    packages: string[];
  }
  interface PolicyView {
    exists: boolean;
    rules: Vow.Rule[];
    words: string[];
    breaches: Vow.Breach[];
  }
  interface Problem {
    line: number;
    code: string;
    msg: string;
    fix: string;
  }
  interface ProjectDraft {
    files: Vow.DraftFile[];
    rules: Vow.Rule[];
    words: string[];
    problems: string[];
    why: string;
  }
  /**
   * One line of vow.policy: allow EFFECT(SCOPE) in "FILE"; or allow link "LIB"; (effect "link", scope the library).
   */
  interface Rule {
    effect: string;
    scope: string;
    file: string;
  }
  /**
   * The app as it runs: whether it still is, what it printed, the address it serves, and where it stopped
   * (crash.file relative to the project) if it crashed; fn is the function there.
   */
  interface RunView {
    running: boolean;
    built: boolean;
    log: string;
    url: string;
    crash: Vow.Crash;
    fn_name: string;
  }
  interface Saved {
    ok: boolean;
    problems: Vow.Problem[];
  }
  /**
   * ollama: where Ollama, or any server that speaks its OpenAI-style API, answers; "" is this computer.
   */
  interface Settings {
    provider: string;
    model: string;
    vowc: string;
    root: string;
    record: boolean;
    ollama: string;
  }
  /**
   * Where an app stands for shipping: its name, its icon (the SVG the model drew, and whether icon.png is made from
   * it), and what it needs for a release on GitHub.
   */
  interface ShipView {
    name: string;
    svg: string;
    has_png: boolean;
    git: boolean;
    remote: boolean;
    workflow: boolean;
    built: string;
  }
  interface Strength {
    name: string;
    caught: number;
    total: number;
  }
  /**
   * One thing left to do: a body to write ("write"), code that doesn't compile ("error"), an example
   * that fails ("fix"), or a header whose contract vowc test can't hold the body to ("header": the person's call). name is the function it is in, "" when it is outside every function.
   */
  interface Todo {
    file: string;
    name: string;
    kind: string;
    why: string;
    line: number;
  }
  interface Update {
    current: string;
    latest: string;
    newer: boolean;
    error: string;
  }
  /**
   * One word the editor can offer. kind is fn, method, struct, keyword or effect; sig and effects are what the
   * list shows beside the name, note what vowc doc says about it.
   */
  interface Word {
    name: string;
    kind: string;
    sig: string;
    effects: string;
    note: string;
  }
  /**
   * How writing one body went: whether it passes, after how many tries, and the tries that failed.
   */
  interface Written {
    ok: boolean;
    tries: number;
    why: string;
    misses: Vow.Attempt[];
  }
}
/** The program's pub functions. Each call goes to the program and its promise holds the result; a panic, a broken requires or a wrong argument rejects it. */
declare const vow: {
  /**
   * Effects: reads environment variables; reads files.
   */
  readonly settings: () => Promise<Vow.Settings>;
  /**
   * Effects: reads environment variables; writes, creates or deletes files.
   */
  readonly save_settings: (s: Vow.Settings) => Promise<boolean>;
  /**
   * Which providers have a key, in the environment or the keychain. The keys themselves never reach the page.
   * Effects: reads secrets (each can only be sent to its own host).
   */
  readonly keys: () => Promise<Vow.Keys>;
  /**
   * Effects: reads secrets (each can only be sent to its own host).
   */
  readonly save_key: (provider: string, key: string) => Promise<boolean>;
  /**
   * Effects: reads secrets (each can only be sent to its own host).
   */
  readonly forget_key: (provider: string) => Promise<boolean>;
  /**
   * Effects: reads environment variables; reads and writes files; asks you to pick files.
   */
  readonly choose_project: () => Promise<string>;
  /**
   * The project's .vow files, two folders deep at most, as paths relative to root.
   * Effects: reads files.
   */
  readonly files: (root: string) => Promise<string[]>;
  /**
   * Effects: reads files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly functions: (root: string, rel: string) => Promise<Vow.Fn[]>;
  /**
   * Every word the editor may offer in a file: the project's functions and types (another file's pub ones
   * only), the library as this vowc documents it, and Vow's keywords and effects.
   * Effects: reads files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly vocabulary: (root: string, rel: string) => Promise<Vow.Word[]>;
  /**
   * How the window was laid out (pane widths, what is shut), as the page keeps it: a small JSON object, "{}" at first.
   * Effects: reads environment variables; reads files.
   */
  readonly ui_state: () => Promise<string>;
  /**
   * Effects: reads environment variables; writes, creates or deletes files.
   * Needs: layout.len < 4000.
   */
  readonly save_ui_state: (layout: string) => Promise<boolean>;
  /**
   * Builds the project's main.vow (as a desktop app when it has a ui folder) and starts it in the background,
   * in the project's folder, with what it prints going to a log; stops a copy already running first.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly run_start: (root: string) => Promise<Vow.RunView>;
  /**
   * What the running app has printed so far, and whether it is still running.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly run_view: (root: string) => Promise<Vow.RunView>;
  /**
   * Stops the app Altar started for this project, if it is running.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly run_stop: (root: string) => Promise<boolean>;
  /**
   * The page's source files (ui/), as the project's own paths; none when the app has no page.
   * Effects: reads files.
   */
  readonly page_files: (root: string) => Promise<string[]>;
  /**
   * A page file's text; "" for a path that is not one, or a file that is not there.
   * Effects: reads files.
   */
  readonly read_page: (root: string, rel: string) => Promise<string>;
  /**
   * What vowc (and tsc) say about a page file as it is in the editor: its own problems by line, others by file.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: page_rel(rel).
   */
  readonly check_page: (root: string, rel: string, text: string) => Promise<Vow.Problem[]>;
  /**
   * Saves a page file and checks the project with it.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: page_rel(rel).
   */
  readonly save_page: (root: string, rel: string, text: string) => Promise<Vow.Saved>;
  /**
   * The model writes a page file from what the person wants, against the app's pub functions as vowc types
   * them for the page (ui/vow.d.ts); its answer is checked as it would be saved, and nothing is written.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: page_rel(rel).
   */
  readonly write_page: (root: string, rel: string, want: string, text: string) => Promise<Vow.Draft>;
  /**
   * The model builds or changes the page in parts: one React component per file in ui/src/components, App.tsx only
   * putting them together, against the app's pub functions as vowc types them (ui/vow.d.ts). It sees every page
   * file and sends back only those it adds or changes; one round to fix what vowc finds. Nothing is written.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   */
  readonly write_ui: (root: string, want: string) => Promise<Vow.PageDraft>;
  /**
   * The page's packages, as ui/package.json lists them.
   * Effects: reads files.
   */
  readonly packages: (root: string) => Promise<Vow.Package[]>;
  /**
   * Adds a package from the npm registry to the page: a name, with a version after @ if wanted.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly add_package: (root: string, spec: string) => Promise<Vow.Npm>;
  /**
   * Takes a package out of the page.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly remove_package: (root: string, name: string) => Promise<Vow.Npm>;
  /**
   * Saves drafted page files and checks the project with them.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly save_ui: (root: string, fs: Vow.DraftFile[]) => Promise<Vow.Saved>;
  /**
   * Gives an app without a page one: the React and TypeScript starter vowc makes, with an empty App for the
   * model or the person to fill. Then npm installs its packages when npm is there. False if it has a ui/ already.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly add_page: (root: string) => Promise<boolean>;
  /**
   * What vowc test says about each example in one file.
   * Effects: reads files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly test_file: (root: string, rel: string) => Promise<Vow.Mark[]>;
  /**
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly overview: (root: string) => Promise<Vow.Overview>;
  /**
   * A fingerprint of the project's code and page: the same while nothing is edited, so the page can keep what
   * vowc said last time instead of asking again (switching files changes nothing).
   * Effects: reads files.
   */
  readonly project_digest: (root: string) => Promise<string>;
  /**
   * Every function in the project, with the effects it names and the project functions it calls.
   * Effects: reads files.
   */
  readonly project_map: (root: string) => Promise<Vow.Node[]>;
  /**
   * The lines of the project that hold the text, as a whole word when whole is true.
   * Effects: reads files.
   */
  readonly search: (root: string, text: string, whole: boolean) => Promise<Vow.Hit[]>;
  /**
   * Copies the project's Vow files, policy and page files aside before an agent changes them, under label.
   * Effects: reads the clock; reads environment variables; reads and writes files.
   */
  readonly checkpoint: (root: string, label: string) => Promise<string>;
  /**
   * The checkpoints of a project, newest first.
   * Effects: reads environment variables; reads files.
   */
  readonly checkpoints: (root: string) => Promise<Vow.Checkpoint[]>;
  /**
   * Puts the project's Vow files and policy back as they were at a checkpoint, after keeping the present
   * state as a checkpoint of its own, so the undo can be undone too. Files made since are left alone.
   * Effects: reads the clock; reads environment variables; reads and writes files.
   * Needs: checkpoint_id(id).
   */
  readonly restore: (root: string, id: string) => Promise<boolean>;
  /**
   * vowc check's problems in a function as the editor has it, counted from its first line. Nothing is saved.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly check_draft: (root: string, rel: string, name: string, whole: string) => Promise<Vow.Draft>;
  /**
   * The function with every fix vowc suggests applied, and what is left after. Nothing is saved.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly fix_draft: (root: string, rel: string, name: string, whole: string) => Promise<Vow.Draft>;
  /**
   * Puts a whole function (doc comment, header and body) back in its file, a new one when name is "", then
   * checks it; problems are counted from the function's first line.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly save_fn: (root: string, rel: string, name: string, whole: string) => Promise<Vow.Saved>;
  /**
   * How many deliberate changes to each body the tests catch (runs the tests).
   * Effects: reads files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly strength: (root: string, rel: string) => Promise<Vow.Strength[]>;
  /**
   * The next clause the model would add to a header, or "" if it has none.
   * Effects: reads environment variables; reads files; calls AI models.
   * Needs: safe_rel(rel).
   */
  readonly complete: (root: string, rel: string, header: string) => Promise<string>;
  /**
   * What the model would type next at the cursor in a function body: a few lines, "" when it has nothing.
   * before and after are the function's text either side of the cursor.
   * Effects: reads environment variables; reads files; calls AI models.
   * Needs: safe_rel(rel).
   */
  readonly suggest_code: (root: string, rel: string, before: string, after: string) => Promise<string>;
  /**
   * The function as the model would fix it so that vowc's problems go away, checked; nothing is saved.
   * text is "" when the model sent back no function.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly model_fix: (root: string, rel: string, name: string, whole: string, problems: string) => Promise<Vow.Draft>;
  /**
   * The model writes one function's body until vowc check and vowc test pass, or TRIES runs out. main's loop
   * answers this call itself, in the background; this body is what it would do waiting.
   * Effects: reads the clock; reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly write_body: (root: string, rel: string, name: string, hint: string) => Promise<Vow.Written>;
  /**
   * The model debugs a body it couldn't write: from its failed tries, what is really in the way, what it would
   * try next itself, and what it needs from the person. tried is those tries as the page shows them.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly diagnose: (root: string, rel: string, name: string, tried: string) => Promise<Vow.Help>;
  /**
   * Where the training record is kept, for the settings sheet.
   * Effects: reads environment variables.
   */
  readonly corpus_file: () => Promise<string>;
  /**
   * How many passing bodies the training record holds.
   * Effects: reads environment variables; reads files.
   */
  readonly kept: () => Promise<number>;
  /**
   * Headers for what the person describes, drafted by the model to fit the file. Nothing is saved.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly draft_headers: (root: string, rel: string, want: string) => Promise<string[]>;
  /**
   * Adds headers to a file as functions waiting for their bodies, then checks it.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly add_headers: (root: string, rel: string, headers: string[]) => Promise<Vow.Saved>;
  /**
   * Takes a function out of its file, then checks it.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly remove_fn: (root: string, rel: string, name: string) => Promise<Vow.Saved>;
  /**
   * Takes a function's body back out, so the model writes it again.
   * Effects: reads and writes files.
   */
  readonly clear_body: (root: string, rel: string, name: string) => Promise<boolean>;
  /**
   * Starts a new, empty .vow file in the project; its relative path, or "" if it can't.
   * Effects: reads and writes files.
   */
  readonly new_file: (root: string, rel: string) => Promise<string>;
  /**
   * The model drafts a project: its files with every function's header, bodies left unwritten, and the
   * policy it should live inside. Nothing is written until the person creates it.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   */
  readonly draft_project: (want: string, window: boolean) => Promise<Vow.ProjectDraft>;
  /**
   * The model plans a change to the project from what the person asks: new and changed headers, removed functions,
   * and the policy if it must allow more. The plan has to compile before the person sees it; nothing is written.
   * Effects: reads and writes files; calls AI models; runs other programs, which can do anything you can.
   */
  readonly plan_change: (root: string, want: string) => Promise<Vow.ChangePlan>;
  /**
   * The page file a change request updates: the React App, else the first script or page.
   * Effects: reads files.
   */
  readonly main_page: (root: string) => Promise<string>;
  /**
   * Writes an accepted plan into the project: its files and, if it has one, its policy.
   * Effects: reads and writes files.
   */
  readonly apply_plan: (root: string, plan: Vow.ChangePlan) => Promise<boolean>;
  /**
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly ship_view: (root: string) => Promise<Vow.ShipView>;
  /**
   * The model draws the app's icon, or redraws the one it drew, as an SVG; "" when it sends back none that is only
   * a picture.
   * Effects: reads environment variables; reads files; calls AI models.
   */
  readonly draw_icon: (root: string, want: string, svg: string) => Promise<string>;
  /**
   * Keeps the icon: icon.svg to draw from again, and icon.png, the 1024-pixel picture vowc builds into the app,
   * which the page rendered from it (base64).
   * Effects: reads and writes files.
   */
  readonly save_icon: (root: string, svg: string, png64: string) => Promise<boolean>;
  /**
   * Builds the release of the app for this system: the page's packages first if it has any, then vowc's --release
   * build into release/, and on a Mac a zip of the app beside it, ready to hand over.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly build_release: (root: string) => Promise<Vow.Built>;
  /**
   * Shows a built app in the system's file browser.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly reveal: (path: string) => Promise<boolean>;
  /**
   * Adds the GitHub workflow that builds the app for macOS, Linux and Windows from a v* tag, pinned to the commit
   * of Vow that Altar builds with (VOW_REF; the newest Vow when that can't be told).
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly add_workflow: (root: string) => Promise<boolean>;
  /**
   * Commits what is there, pushes it, then tags it v{version} and pushes the tag, which starts the release
   * workflow on GitHub; what git said.
   * Effects: runs other programs, which can do anything you can.
   * Needs: version_ok(version).
   */
  readonly release_on_github: (root: string, version: string) => Promise<string>;
  /**
   * Where new projects go until the person picks somewhere else: a Vow folder in their home.
   * Effects: reads environment variables.
   */
  readonly default_parent: () => Promise<string>;
  /**
   * Where a new project should go.
   * Effects: asks you to pick files.
   */
  readonly choose_parent: () => Promise<string>;
  /**
   * Makes the project folder with its files, policy and a first commit, and opens it. The folder, or "" if
   * it already exists or the name won't do.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly create_project: (parent: string, name: string, draft: Vow.ProjectDraft, want: string, window: boolean) => Promise<string>;
  /**
   * How well a model writes a body that already passes: on a copy of the project, the body is taken out and
   * the model writes it again to the same header. The project itself is never touched, and nothing is recorded.
   * Effects: reads the clock; reads and writes files; calls AI models; runs other programs, which can do anything you can.
   * Needs: safe_rel(rel).
   */
  readonly bench: (root: string, rel: string, name: string, provider: string, model: string) => Promise<Vow.Written>;
  /**
   * The policy's rules in plain words, and every place the code needs more than they allow.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly policy: (root: string) => Promise<Vow.PolicyView>;
  /**
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly save_policy: (root: string, rules: Vow.Rule[]) => Promise<Vow.PolicyView>;
  /**
   * A first policy: exactly what the code does today, found by checking it against an empty one.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly policy_from_code: (root: string) => Promise<Vow.PolicyView>;
  /**
   * Where the project stands: branch, uncommitted files, and what changed in power since the base. Only git and
   * vowc, so it is quick enough to ask after every save.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly git_state: (root: string) => Promise<Vow.Git>;
  /**
   * The project on GitHub: whether gh is signed in, whether the project has a remote, and the branch's PR with its
   * checks and review comments (each placed on the function its line falls in).
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly github: (root: string) => Promise<Vow.Hub>;
  /**
   * A project with no remote yet becomes a GitHub repository of the same name, public or private, with its commits pushed.
   * Effects: runs other programs, which can do anything you can.
   */
  readonly publish: (root: string, public: boolean) => Promise<string>;
  /**
   * Merges the branch's PR once its checks pass, deletes the branch and goes back to the base, brought up to date.
   * Effects: runs other programs, which can do anything you can.
   */
  readonly merge_pr: (root: string) => Promise<string>;
  /**
   * Every function changed since the last commit, with what it may do and whether its tests pass:
   * what a person reads before they commit what the model wrote. tests is "pass", "fail" or "none".
   * What changed in the project since a checkpoint (since), or since the last commit when since is "", function by
   * function with what each changed contract means, and the policy's change.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly review: (root: string, since: string) => Promise<Vow.Changed[]>;
  /**
   * Effects: runs other programs, which can do anything you can.
   * Needs: branch_ok(name).
   */
  readonly new_branch: (root: string, name: string) => Promise<string>;
  /**
   * Commits the project's .vow files and their test records, nothing else, and pushes a branch already on GitHub.
   * Effects: reads files; runs other programs, which can do anything you can.
   */
  readonly commit: (root: string, message: string) => Promise<string>;
  /**
   * Pushes the branch and opens a pull request whose body is vowc's review of what changed.
   * Effects: reads and writes files; runs other programs, which can do anything you can.
   */
  readonly open_pr: (root: string, title: string) => Promise<string>;
  /**
   * Effects: opens links, files and apps.
   */
  readonly open_link: (url: string) => Promise<boolean>;
  /**
   * An Ollama address as the runtime takes it: host and port, or a whole https:// address; a trailing slash or
   * /v1 is dropped, http:// is implied, and empty is this computer.
   * Effects: none (pure).
   * Example: ollama_host("") == "127.0.0.1:11434"
   * Example: ollama_host("  ") == "127.0.0.1:11434"
   * Example: ollama_host("ubuntu-pc.local:8090") == "ubuntu-pc.local:8090"
   * Example: ollama_host("http://ubuntu-pc.local:8090/v1/") == "ubuntu-pc.local:8090"
   * Example: ollama_host("https://box.example/v1") == "https://box.example"
   */
  readonly ollama_host: (address: string) => Promise<string>;
  /**
   * The models a provider offers you, for the settings sheet: Anthropic's and OpenAI's lists (each key goes only to
   * its own host, and only when one is kept), the models Ollama has on this computer, or Ollama's cloud models.
   * Empty when it can't tell.
   * Ollama's list comes from wherever the settings say it answers, which may be another computer, so this may reach any host.
   * Effects: network access (any host); reads secrets (each can only be sent to its own host).
   */
  readonly models: (provider: string, address: string) => Promise<string[]>;
  /**
   * This build's version, for the settings sheet.
   * Effects: none (pure).
   */
  readonly current_version: () => Promise<string>;
  /**
   * The latest release on GitHub, and whether it is newer than this build. While the repository is private,
   * GitHub's public answer is "Not Found", so it asks a signed-in gh instead.
   * Effects: network only to api.github.com; runs other programs, which can do anything you can.
   */
  readonly check_update: () => Promise<Vow.Update>;
  /**
   * On a Mac or Linux, runs the install line as its own process: it fetches the latest release, puts it in place
   * of this one (your settings and keys stay) and opens it. On Windows it opens the release page instead.
   * Effects: opens links, files and apps; runs other programs, which can do anything you can.
   */
  readonly install_update: () => Promise<boolean>;
  /**
   * f(text) for each page_send(text) from the program's main loop.
   */
  readonly on: (f: (text: string) => void) => void;
};
/** Keys the page keeps in the keychain itself (page uses Secret("NAME")); the program never sees the value. */
declare const vowSecret: {
  readonly save: (name: string, value: string) => Promise<boolean>;
  readonly forget: (name: string) => Promise<boolean>;
};
/** Draws each camera frame on canvas (after camera_start in the program); returns a function that stops it. */
declare const vowCamera: {
  readonly preview: (canvas: HTMLCanvasElement, opts?: { mirror?: boolean; onFps?: (fps: number) => void }) => () => void;
};
/** The app's window: show() brings it forward, from a menu bar popover. */
declare const vowWindow: { readonly show: () => Promise<void> };
