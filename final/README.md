# My StudySpace: a customizable study workspace

## Presentation: https://canva.link/e9cync4tror6v0d


## What it is for
This is an app for users who need to reduce distractions during their study sessions through this adaptable workspace that can be configured to their unique needs for that session. The user can build their page using different preconfigured widgets and style them according to their preferences from a limited palette of options mainly using blues and greens to promote calm and reduce the distracyion of customizing the space before working. The then can use and save their layouts to fit their specific session whether it is completing a reading or studying for a test!

## Who would use it
Any student whose workspace needs change by the subject or task. Ideal for people who are visual learners and prefer and visually organized way to keep track of all of their tasks and for people juggling multiple types of classes (i.e. design vs humanities vs prgramming)

## User Story
As a student whose study needs and preferred environments vary depending on the subject or task, I want to customize my digital study space with the tools and visual atmosphere that work best for me, so that I can create a focused environment without switching between multiple apps.

## How to run it

Create 2 terminals, one to run npm run server, one to run npm run dev
 
```bash
npm install          # once
npm run server       # terminal 1: json-server on http://localhost:3000 (the database, db.json)
npm run dev          # terminal 2: the app on http://localhost:5173
npm run build        # production build; should finish with no errors
```
 
Both the server and the app must be running. If the server is off, every part of the app that needs data shows a message saying so (for example "Could not reach the server. Is `npm run server` running?"), and nothing crashes.
 
> TODO: confirm these three script names match `package.json`.
 
`db.json` is the database. (If you skipped the `vite.config.js` change from earlier, add `server: { watch: { ignored: ["**/db.json"] } }`, or the page can reload while you type.) It holds `widgets`, `todos`, `widgetContent`, `style` and `templates`. In `vite.config.js`, `db.json` is excluded from Vite's file watcher, because json-server rewrites that file on every save and Vite would otherwise reload the page mid-typing.
 
## Which three things from the list you used, and what each one is doing
1. **Redux Toolkit slices (4 of them).** `workspace` holds the widgets (id, type, title, column, settings). `tasks` holds every todo for every list in one array. `appearance` holds the style settings. `content` holds what is typed into text and journal widgets. Components read through selectors and change things by dispatching, and no component knows where the data lives.
2. **`createAsyncThunk` with all three outcomes handled.** Every request that changes data (add, edit, toggle and remove a task; add, remove, rename, move a widget; save style; save content) is a thunk. Each has a `rejected` case that puts a message on screen (a red banner at the top of the workspace, or a line inside the widget). A failed load shows an error screen, not a blank one.
3. **Selectors:** Components read state through selectors instead of duplicating it locally. `selectContent(state, widgetId)` retrieves one widget's text, while the memoized `selectTasksByList(state, listId)` derives the tasks for one list. This keeps each component focused on the data it needs.


Redux Toolkit provides the `configureStore`, `createSlice`, and `createAsyncThunk` APIs used for these patterns.
## One architecture decision, and my reasoning.

My midterm gave every list its own Context provider that fetched and held only that list's todos. That is fine for one list. It stops working the moment the **progress tracker** exists, because the tracker has to count tasks across several lists it does not own. With one provider per list there is no clean way to ask a question about more than one of them. The tracker would need its own copy of every list's todos, and two copies of the same task can disagree.
 
So all tasks live in one array in the `tasks` slice, each carrying a `listId`. A list asks for its own with `selectTasksByList(state, listId)`. The tracker asks for any combination with `selectProgressForLists(state, listIds)`. There is exactly one copy of each task, so checking a box in a list changes the tracker on the next render with no code connecting the two.

Where the other state lives, and why:
| Widgets, tasks, style, content | Redux | Shared across components and saved to the server |
| Which list a tracker follows | Redux (in the widget's `settings.listIds`) | It must survive a refresh and be saved in templates |
| Progress percentage, remaining count, "overdue", which column a widget is in | **Computed, never stored** | A stored copy could disagree with the data it came from |
| Is the edit form open, form drafts, the All/Active/Done filter, which panel is open, the column picker | `useState` in the component | Nobody else cares, and it should vanish when the component does |
| Timer digits | `useState` in `TimerWidget` | Only the timer uses them (and a limitation: they reset on refresh) |

## Features
 
- **Todo lists**: add, edit, complete and delete tasks; All / Active / Done filter; optional due date and time (tasks past due and not done are marked overdue); optional notes. Data survives a refresh.
- **Progress tracker**: tick which lists it follows; shows combined done / total and a percentage (combined, not an average of lists). Handles no lists chosen, empty lists and deleted lists.
- **Timer** (editable hours, minutes, seconds; play, pause, restart), **Intention** note and **Journal** (both saved automatically).
- **Columns**: when you add a widget you choose which of four columns it goes in. A widget can be moved later from its header. One column on phones.
- **Appearance**: widget, background and text colors; five widget finishes; widget and background opacity (applied to the background only, so text never fades); heading and body fonts. Text switches to a readable color automatically if your choice would be unreadable. Buttons and the progress bar follow the text color. Cancel puts back the previous style.
- **Templates**: save the current layout and style (no content, no tasks); applying one replaces the current widgets (and deletes their tasks and notes, which the panel says).
- **States**: loading, error and empty states for the workspace, each list, the tracker and the content widgets, including a message when the workspace has no widgets at all.

## What broke, and how I worked it out
I had a lot of trouble with the data persistence with the content of the text widgets. Because I didn't want to create a whole new context just to save plain text information. 
I was struggling to understand how to update the existing record of the widget I had by updating its contents sub field but found myself constantly making new records instead of patching to an existing widget with an ID. 
What I ended up doing was keeping a widgetID and a recordID.Saves find an existing content row through widgetId, then PATCH using that row’s actual id; they POST only when no linked row exists. Axios and JSON Server handle the durable save. Redux holds the current in-memory state; it doesn’t persist data by itself. A record's id is now the widget's id, so saving is just an update to /widgetContent/<widgetId>, or a create with that same id the first time. the store now remembers which records exist (onServer). A save goes straight to an update or a create, and deleting a widget that was never typed into skips the request


## What I would add with another week
I want to push the UI of the app to have some sort of responsive ambient mesh gradient, but on a more technical UX perspective, I'd like to give users the agency to decide which columns they want to add their widgets to so they have even more control over their workspace. I recently got introduced to a vibe coded app my friend's friend made that logs study sessions so I think it could be cool to add a stopwatch widget and some sort of save session action that saves the time, tasks done, and maybe a user written reflection or something that is both shareable and saveable on a database that they can access their previous sessions on. 
