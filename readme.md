# Glassmorphism style to-do list with drag and drop — with subtasks, json import and sessions

Fork of [natansalgado/todo-list](https://github.com/natansalgado/todo-list) that keeps the
original app as it was and adds subtasks, a json importer and several sessions.

### [CLICK HERE TO TEST THIS FORK!](https://juanjose2325.github.io/todo-list/)

![todolist](https://user-images.githubusercontent.com/118204748/228327496-448934f4-d325-4e24-a60e-59eba98bc3ab.png)

## Subtasks

Every task has a little arrow on its left side, closed by default. Clicking it expands a
menu below the task with:

- the subtasks already added, in a smaller font and with a bigger left indentation so it's clear
  they belong to the task above;
- a **new subtask** button, centered, with the same style as the **new item** button.

Other details:

- the arrow shows how many subtasks a task has, so you can see it while the menu is closed;
- each subtask has a checkbox: ticking it crosses the subtask out instead of deleting it;
- subtasks can be dragged to reorder them, and moved to another task (both have to be expanded);
- each subtask can be edited or deleted with the same modals as the regular items;
- there's no limit, add as many subtasks as you need;
- subtasks are saved together with their task, and they travel with it when you drag the task
  to another list.

## Tasks from json

The `+` of the **add a new item** menu opens a second view, same size and style, where a whole
list of tasks can be pasted at once as json:

- the button on the top right copies a prompt to the clipboard, ready to paste into a chat with
  an AI so it answers with the json;
- the json accepts the `todo`, `doing` and `done` keys, tasks as plain text or as an object with
  `subtasks`, and subtasks with `done: true` to import them already crossed out;
- the back arrow returns to the add-a-new-item menu.

```json
{
  "todo": [
    {
      "task": "Task with subtasks",
      "subtasks": ["Pending subtask", { "task": "Finished subtask", "done": true }]
    },
    "Task without subtasks"
  ],
  "doing": [],
  "done": []
}
```

## Sessions

One browser can hold several independent boards — study, work, hobbies — instead of needing a
different browser for each one. Next to the gear button:

- with a single session the button is a `+` that creates a new one;
- with two, it swaps between them (and a `+` next to it adds a third);
- with three or more, it opens a small menu above the button to pick one.

The name of the current session is shown on the left of the bar, with the same pencil icon used
by the tasks to rename it. Each session keeps its own lists **and its own theme**, so the study
board can be green while the hobbies one is purple.

Data saved by the original version, and by this fork before sessions existed, is migrated into
the first session automatically.

## Original features

### New item addition
![new item](https://user-images.githubusercontent.com/118204748/228307092-9e67964e-8e54-442a-bee2-4afd563ac6a7.gif)

### Drag and drop system
![drag and drop](https://user-images.githubusercontent.com/118204748/228309063-b3b9f7ca-d411-43a6-ab2d-333ca8e15c53.gif)

### Edit item system
![edit item](https://user-images.githubusercontent.com/118204748/228309337-86888256-6540-497c-90a5-294769f53916.gif)

### Delete item system
![delete item](https://user-images.githubusercontent.com/118204748/228309526-0ca75554-c6a8-4cc1-b23b-5e71d8c94211.gif)

### Color theme change
![color theme](https://user-images.githubusercontent.com/118204748/228309843-fc4dee9d-c534-42f5-a8d6-46f66dbad8aa.gif)

### Responsive
![responsive](https://user-images.githubusercontent.com/118204748/228314186-2de0e901-af7c-401a-8114-83a6b25b8eba.gif)

## Running it

```bash
npm install
npm run dev
```

## Technologies used
`react`
`vite`
`typescript`
`html`
`react-redux`
`react-beautiful-dnd`
`react-icons`
`styled-components`
`git & github`
