# job-search-kit

## 0.11.0

### Minor Changes

- [#38](https://github.com/tjj9020/agentic-job-search-kit/pull/38) [`f26fbdd`](https://github.com/tjj9020/agentic-job-search-kit/commit/f26fbdd273bf149a81f484eabf0fbd4982965318) Thanks [@JoseFreeman](https://github.com/JoseFreeman)! - Before a resume, note or LinkedIn change uses a number that may be your employer's private data, such as a customer's value or what the company spends, the kit checks with you first, and interview prep leaves such figures out of the answers it sketches and the brief it saves.

- [#50](https://github.com/tjj9020/agentic-job-search-kit/pull/50) [`09758d2`](https://github.com/tjj9020/agentic-job-search-kit/commit/09758d22daa0fe093fdd9a6a8eb028d73bb971bb) Thanks [@tjj9020](https://github.com/tjj9020)! - The job report now remembers where it looked and when. Employers you name take turns instead of being picked at random, at least one of them is checked in every report even when government jobs are on your list, and a careers page that fails to open three reports in a row is pointed out so you can drop it or swap it.

### Patch Changes

- [#35](https://github.com/tjj9020/agentic-job-search-kit/pull/35) [`8cc7ba7`](https://github.com/tjj9020/agentic-job-search-kit/commit/8cc7ba75ef9fa0de6df90d34a4c8f1de9e7d71fd) Thanks [@JoseFreeman](https://github.com/JoseFreeman)! - Saved files are easier to tell apart: the job-search file you keep between sittings now has the date in its name, and every skill that changes it gives it back. Resumes and interview briefs are named with your name, a short company name and the role.

- [#53](https://github.com/tjj9020/agentic-job-search-kit/pull/53) [`e075860`](https://github.com/tjj9020/agentic-job-search-kit/commit/e0758604a640b52433fe9e013b084f34d619a1fb) Thanks [@tjj9020](https://github.com/tjj9020)! - Resume and interview brief file names now treat accents and punctuation the same way every time: your name keeps its accents and hyphens, apostrophes are dropped, and the company and role are written without accents. The rules for the job-search file you keep between sittings are also laid out in the order they happen.

- [#52](https://github.com/tjj9020/agentic-job-search-kit/pull/52) [`6ff817b`](https://github.com/tjj9020/agentic-job-search-kit/commit/6ff817b1dac176895d812a5daf2fde7ce2c53c73) Thanks [@tjj9020](https://github.com/tjj9020)! - When one of your stories corrects something your resume overstated, the short profile the job report and LinkedIn drafts are written from is corrected too, so the old wording can't come back.

- [#51](https://github.com/tjj9020/agentic-job-search-kit/pull/51) [`ec361e7`](https://github.com/tjj9020/agentic-job-search-kit/commit/ec361e7ba511faae5ee0957fd72279878f3b05c4) Thanks [@tjj9020](https://github.com/tjj9020)! - Your voice profile's status line now has one fixed form: it starts with "draft" until you approve the whole profile, then "approved". Whether your voice is ready no longer depends on how the line happened to be worded. Profiles you already have keep working.

## 0.10.3

### Patch Changes

- [#46](https://github.com/tjj9020/agentic-job-search-kit/pull/46) [`2e02ac1`](https://github.com/tjj9020/agentic-job-search-kit/commit/2e02ac1d4a4ff397c6e5f2c2531e19b77e2e5350) Thanks [@tjj9020](https://github.com/tjj9020)! - When you tell the kit you applied or heard back, your tracker now keeps the status to one word and puts the date in its notes, so you can always see when you applied as well as when your resume was written.

## 0.10.2

### Patch Changes

- [#34](https://github.com/tjj9020/agentic-job-search-kit/pull/34) [`f391f00`](https://github.com/tjj9020/agentic-job-search-kit/commit/f391f006fe1dd05de254304cb6581de7d8c5d743) Thanks [@JoseFreeman](https://github.com/JoseFreeman)! - The job report no longer promises to check every employer you name on every run; when you name more than fit, they're checked in rotation.

- [#36](https://github.com/tjj9020/agentic-job-search-kit/pull/36) [`d623ef2`](https://github.com/tjj9020/agentic-job-search-kit/commit/d623ef24a91e2f6cfc1a0d79a48a72a0a6d7210e) Thanks [@JoseFreeman](https://github.com/JoseFreeman)! - When you choose between two ways of writing something, the two versions now differ in only one thing, so your choice means what you meant. When you edit a line yourself, the kit now trusts that over the choices you made earlier.

## 0.10.1

### Patch Changes

- [#31](https://github.com/tjj9020/agentic-job-search-kit/pull/31) [`7ca3bed`](https://github.com/tjj9020/agentic-job-search-kit/commit/7ca3bed3152353ab10ebe0ae17fd04dbe3b140ad) Thanks [@tjj9020](https://github.com/tjj9020)! - Adds install steps for the Gemini app, with a set of ZIP files packed the way Gemini expects. Each app now has its own section in the README, so you can link straight to the steps for Claude, ChatGPT or Gemini.

## 0.10.0

### Minor Changes

- [#28](https://github.com/tjj9020/agentic-job-search-kit/pull/28) [`4e650db`](https://github.com/tjj9020/agentic-job-search-kit/commit/4e650dbaf94222fccf428390fe9771c3e55b0532) Thanks [@tjj9020](https://github.com/tjj9020)! - All six skills were rewritten to follow current skill-writing guidance: about half the length, with reasons in place of long rule lists, and detail that is only sometimes needed moved into reference files. Behavior is meant to be the same, with two small improvements: it no longer reads back a number you stated clearly, and it tells you when one part ends and the next begins.

## 0.9.1

### Patch Changes

- [#26](https://github.com/tjj9020/agentic-job-search-kit/pull/26) [`383701b`](https://github.com/tjj9020/agentic-job-search-kit/commit/383701be4e5cca9869e5acf64996e3c55fa2008e) Thanks [@tjj9020](https://github.com/tjj9020)! - When something isn't possible in your app, the kit now says so in plain words and moves on to the next useful thing. It no longer asks you to approve, allow or turn anything on, no longer promises a job report before checking it can search, and no longer talks about folders in its first message. Opening messages are shorter.

## 0.9.0

### Minor Changes

- [#24](https://github.com/tjj9020/agentic-job-search-kit/pull/24) [`6029d0f`](https://github.com/tjj9020/agentic-job-search-kit/commit/6029d0f2f3329b446efb63009b2a0ea22c0decf0) Thanks [@tjj9020](https://github.com/tjj9020)! - The kit is now built for people who use a desktop or web app and have never opened a terminal. You can install it from Claude's Plugins screen or by downloading and uploading six small files to Claude or ChatGPT. It works out where to keep your job search in each app (a folder on your computer, your project, or a file it hands you to keep) and tells you which. Finished resumes arrive as Word documents, and interview briefs as something you can print.

## 0.8.0

### Minor Changes

- [#22](https://github.com/tjj9020/agentic-job-search-kit/pull/22) [`49478b4`](https://github.com/tjj9020/agentic-job-search-kit/commit/49478b41da31d3810efcbcbc008a4c104fa34ac9) Thanks [@tjj9020](https://github.com/tjj9020)! - The job report now searches a fixed, published list of sources instead of "the major job boards": four general boards, eight employer hiring systems, three government boards, and extra sources chosen for your kind of work. It tells you where it will look on the first run, every report ends with "Where I looked" (what had jobs, what had none, what it couldn't open), and you can say "also check" or "stop checking" to change the list or name employers to watch.

## 0.7.0

### Minor Changes

- [#19](https://github.com/tjj9020/agentic-job-search-kit/pull/19) [`cd3acc8`](https://github.com/tjj9020/agentic-job-search-kit/commit/cd3acc827b40c60609989e9b8af25f83b0944b35) Thanks [@tjj9020](https://github.com/tjj9020)! - LinkedIn is now kept in step with your resume, not fixed once and forgotten. The kit remembers what your profile should say, shows a LinkedIn line on your status board, reminds you of changes you approved but haven't pasted in, and tells you what to update when your stories, dates or target jobs change. In a desktop app with a browser, it can make the edits for you while you watch, one approved change at a time; in a terminal it says it can't and gives you the text to paste. It still never posts, connects or messages for you, and it won't add a public job-hunting line unless you ask.

## 0.6.0

### Minor Changes

- [#17](https://github.com/tjj9020/agentic-job-search-kit/pull/17) [`8683cac`](https://github.com/tjj9020/agentic-job-search-kit/commit/8683cac6d047dcc15a2b02054c71d00109979a25) Thanks [@tjj9020](https://github.com/tjj9020)! - Getting started is much shorter. After your resume, it asks four questions (what job, where, lowest pay, anything you won't take) and your job search is ready. The other questions come later, one at a time, tied to real jobs it shows you. It no longer opens with a critique of your resume, never asks two questions at once, and uses your own words for your work instead of trade terms you didn't use.

## 0.5.0

### Minor Changes

- [#12](https://github.com/tjj9020/agentic-job-search-kit/pull/12) [`2786e23`](https://github.com/tjj9020/agentic-job-search-kit/commit/2786e236f7514888d9ed8e5799918dcdbbf67036) Thanks [@tjj9020](https://github.com/tjj9020)! - Resumes now have to pass three tests before they are handed over: could this line sit on a stranger's resume, could you talk about it for two minutes, and would you say it out loud. The kit tells you which lines are your words and which are its wording, and it refuses requests to exaggerate. Tailored resumes, notes and interview briefs are saved in one folder per job. Added `evals/`: simulated first-time users that run the whole kit end to end, with checks for invented numbers, filler words and jargon.

### Patch Changes

- [#14](https://github.com/tjj9020/agentic-job-search-kit/pull/14) [`de1f4ab`](https://github.com/tjj9020/agentic-job-search-kit/commit/de1f4ab4ab7b4732fbc6b55dc218d2826798df85) Thanks [@tjj9020](https://github.com/tjj9020)! - Ask "which resume did I send them?" and it finds that job in your tracker and shows the exact version you sent, with the date and current status.

## 0.4.1

### Patch Changes

- [#8](https://github.com/tjj9020/agentic-job-search-kit/pull/8) [`1570377`](https://github.com/tjj9020/agentic-job-search-kit/commit/15703773669fcb73185057305fb06c46d9e271de) Thanks [@tjj9020](https://github.com/tjj9020)! - Prepared the repository for outside contributions: a security policy, contribution guide, issue and pull request templates, code owners, Dependabot, pinned workflow actions, and a check that rejects scripts or hidden text inside skills. No change to how the skills behave.

## 0.4.0

### Minor Changes

- [#6](https://github.com/tjj9020/agentic-job-search-kit/pull/6) [`dd959ab`](https://github.com/tjj9020/agentic-job-search-kit/commit/dd959ab971c00bc1f6d0e61e87d925db37128bfe) Thanks [@tjj9020](https://github.com/tjj9020)! - The kit now assumes no AI experience. Every skill talks in plain words, asks one question at a time with an example answer, accepts "I don't know", never asks you to type a command or edit a file, and builds a resume from conversation if you don't have one. Say "skip sales jobs" or "I applied to that one" and it updates your tracker itself. The README and diagram are rewritten around what you say, not which skill runs, and add install steps for the Claude desktop app.

## 0.3.0

### Minor Changes

- [#3](https://github.com/tjj9020/agentic-job-search-kit/pull/3) [`b5145db`](https://github.com/tjj9020/agentic-job-search-kit/commit/b5145dbf68a56f5bdf0cee64d3f1fc5d61ae5bdb) Thanks [@tjj9020](https://github.com/tjj9020)! - Added `interview-prep`, which predicts the questions for a specific role and maps each to a story from your story bank. `tailor-resume` now offers a short recruiter note or cover letter in your voice and records each application in the ledger, and `job-scout` skips roles you already applied to. `career-setup` now tells you the job scout is ready after the first 20 minutes. Added a worked example with a fictional candidate under `examples/`.

- [#4](https://github.com/tjj9020/agentic-job-search-kit/pull/4) [`9dd05bc`](https://github.com/tjj9020/agentic-job-search-kit/commit/9dd05bca0ccf99eedbc7aa9b486eb345599d3092) Thanks [@tjj9020](https://github.com/tjj9020)! - Added `job-search`, a single entry point. Run `/job-search` and it reads your documents, shows a short status board, recommends one next step and takes you there, so you never have to pick between the other skills. `career-setup` no longer opens with a full resume audit: it names the three weakest spots, saves the rest as open questions for the story bank, and imports a story bank or voice profile you already have.

## 0.2.0

- Installable as a plugin for Claude Code, Codex and GitHub Copilot, and through skills.sh for other agents.
- README rewritten with per-agent install steps and a how-it-works diagram.

## 0.1.0

- First version: `career-setup`, `job-scout`, `tailor-resume` and `linkedin-pass`.
