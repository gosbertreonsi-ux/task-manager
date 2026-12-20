# Task Manager

## Architecture and system flow

```mermaid
flowchart LR
N0["Input"] --> N1["React task state"] --> N2["Filtered task list"] --> N3["localStorage"]
```

## Actual selected folder structure

```text
task-manager/
src/{App.jsx,App.css,TaskItem.jsx,TaskList.jsx,assets/,index.css,main.jsx}
public/
index.html
package.json
package-lock.json
vite.config.js
eslint.config.js
.gitignore
README.md
```

Braces group actual siblings; unexpanded directories and ancillary paths are omitted.

## Engineering audit

React 19/Vite 8; add/edit/delete/toggle/filter and clear completed. Task fields id,text,completed. Counter typo tasks.lenght; empty edits allowed; storage parsing unguarded; timestamp IDs and keyboard accessibility need review.

## Local installation and verification

Use a compatible maintained Node.js runtime.

```powershell
npm.cmd ci
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
```

Local UI: http://localhost:5173. No verified public URL. Capture genuine screenshots and test primary workflows before release. Source review only; no runtime tests or application code changes.
