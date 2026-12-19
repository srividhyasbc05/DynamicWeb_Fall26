# My StudySpace: a customizable study workspace

## What it is for
This is an app for users who need to reduce distractions during their study sessions through this adaptable workspace that can be configured to their unique needs for that session. The user can build their page using different preconfigured widgets and style them according to their preferences from a limited palette of options mainly using blues and greens to promote calm and reduce the distracyion of customizing the space before working. The then can use and save their layouts to fit their specific session whether it is completing a reading or studying for a test!

## Who would use it
Any student whose workspace needs change by the subject or task. Ideal for people who are visual learners and prefer and visually organized way to keep track of all of their tasks and for people juggling multiple types of classes (i.e. design vs humanities vs prgramming)

## User Story
As a student whose study needs and preferred environments vary depending on the subject or task, I want to customize my digital study space with the tools and visual atmosphere that work best for me, so that I can create a focused environment without switching between multiple apps.

## How to run it

Create 2 terminals, one to run npm run server, one to run npm run dev

```bash
npm install          # first time only
npm run server       # json-server on http://localhost:3000
npm run dev          # Vite dev server
```
## Which three things from the list you used, and what each one is doing
1. **Multiple slices:** The Redux store separates the app by responsibility: `workspace` stores widget definitions and settings, `content` stores text and journal entries, `tasks` stores list items, and `appearance` stores the shared style. For example, deleting a list widget is handled by the workspace thunk, while the tasks slice reacts to that action and removes its cached tasks.
2. **Selectors:** Components read state through selectors instead of duplicating it locally. `selectContent(state, widgetId)` retrieves one widget's text, while the memoized `selectTasksByList(state, listId)` derives the tasks for one list. This keeps each component focused on the data it needs.
3. **Async thunks and `extraReducers`:** Thunks handle operations that involve the server. `fetchContents` loads saved text, and `saveContent` queues a save after the user pauses typing. The content reducer updates immediately for a responsive UI; `extraReducers` then record whether the request succeeded or failed. `contentAPI.saveContent` looks up the content row by `widgetId`, patches that row using its actual database `id`, and creates a row only when none exists.

Redux Toolkit provides the `configureStore`, `createSlice`, and `createAsyncThunk` APIs used for these patterns.
## One architecture decision, and my reasoning.

I moved workspace state from React Context into a Redux slice because widgets are shared application data with asynchronous create, rename, update, delete, and template workflows. Keeping widget state and those operations in one slice gives the UI one source of truth and lets related slices respond to the same actions. Context could also share this state, but it would require maintaining the server requests, loading/error states, and cross-feature updates separately. Redux itself does not persist data: Axios calls JSON Server, which writes the records to `db.json`; Redux holds the current in-memory copy and refreshes it from the API when the app loads.
## What broke, and how I worked it out
I had a lot of trouble with the data persistence with the content of the text widgets. Because I didn't want to create a whole new context just to save plain text information. 
I was struggling to understand how to update the existing record of the widget I had by updating its contents sub field but found myself constantly making new records instead of patching to an existing widget with an ID. 
What I ended up doing was keeping a widgetID and a recordID.Saves find an existing content row through widgetId, then PATCH using that row’s actual id; they POST only when no linked row exists. Axios and JSON Server handle the durable save. Redux holds the current in-memory state; it doesn’t persist data by itself.
## What I would add with another week
I want to push the UI of the app to have some sort of responsive ambient mesh gradient, but on a more technical UX perspective, I'd like to give users the agency to decide which columns they want to add their widgets to so they have even more control over their workspace. I recently got introduced to a vibe coded app my friend's friend made that logs study sessions so I think it could be cool to add a stopwatch widget and some sort of save session action that saves the time, tasks done, and maybe a user written reflection or something that is both shareable and saveable on a database that they can access their previous sessions on. 