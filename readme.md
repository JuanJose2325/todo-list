# Glassmorphism style to-do list with drag and drop — with subtasks

Fork of [natansalgado/todo-list](https://github.com/natansalgado/todo-list) that keeps the
original app exactly as it was and adds **expandable subtasks** to every item.

![todolist](https://user-images.githubusercontent.com/118204748/228327496-448934f4-d325-4e24-a60e-59eba98bc3ab.png)

## What's new in this fork: subtasks

Every task now has a little arrow on its left side, closed by default. Clicking it expands a
menu below the task with:

- the subtasks already added, in a smaller font and with a bigger left indentation so it's clear
  they belong to the task above;
- a **new subtask** button with the same style as the **new item** button of the original project.

Other details:

- the arrow shows how many subtasks a task has, so you can see it while the menu is closed;
- each subtask can be edited or deleted with the same modals as the regular items;
- there's no limit, add as many subtasks as you need;
- subtasks are saved in the localStorage together with their task, and they travel with it when
  you drag the task to another list;
- tasks saved before this feature existed keep working, they simply start with no subtasks.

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
