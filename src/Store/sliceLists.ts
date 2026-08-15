import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '.'
import { idGenerator } from '../idGenerator'
import { currentSession, saveLists, Lists } from './storage'

export type { Subtask, ListItem, Lists } from './storage'

interface State {
  lists: Lists[]
  // ids of the items showing their subtasks (not saved, every item starts closed)
  expandedItems: string[]
}

export const edit = {
  listIndex: 0,
  itemIndex: 0,
  subtaskIndex: null as number | null,
  value: ''
}

const initialState: State = {
  lists: currentSession().lists,
  expandedItems: []
}

const save = (state: State) => {
  saveLists(state.lists)
}

const slice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    // LISTS HANDLERS -----------------------
    addNewItem: (state, { payload }) => {
      state.lists[payload.index].items.push({ id: idGenerator(), content: payload.value, subtasks: [] })
      save(state)
    },
    importItems: (state, { payload }) => {
      payload.lists.forEach((list: any) => {
        list.items.forEach((item: any) => {
          state.lists[list.index].items.push({
            id: idGenerator(),
            content: item.content,
            subtasks: item.subtasks.map((subtask: any) => ({
              id: idGenerator(),
              content: subtask.content,
              done: subtask.done
            }))
          })
        })
      })
      save(state)
    },
    editItem: (state, { payload }) => {
      const item = state.lists[edit.listIndex].items[edit.itemIndex]

      if (edit.subtaskIndex === null) {
        item.content = payload
      } else {
        item.subtasks[edit.subtaskIndex].content = payload
      }

      save(state)
    },
    deleteItem: (state, { payload }) => {
      const [deleted] = state.lists[payload.listIndex].items.splice(payload.index, 1)
      state.expandedItems = state.expandedItems.filter(id => id !== deleted.id)
      save(state)
    },
    // SUBTASKS HANDLERS --------------------
    toggleSubtasks: (state, { payload }) => {
      state.expandedItems = state.expandedItems.includes(payload)
        ? state.expandedItems.filter(id => id !== payload)
        : [...state.expandedItems, payload]
    },
    addNewSubtask: (state, { payload }) => {
      const item = state.lists[payload.listIndex].items[payload.index]

      if (!item.subtasks) item.subtasks = []

      item.subtasks.push({ id: idGenerator(), content: payload.value, done: false })
      save(state)
    },
    deleteSubtask: (state, { payload }) => {
      state.lists[payload.listIndex].items[payload.index].subtasks.splice(payload.subtaskIndex, 1)
      save(state)
    },
    toggleSubtaskDone: (state, { payload }) => {
      const subtask = state.lists[payload.listIndex].items[payload.index].subtasks[payload.subtaskIndex]
      subtask.done = !subtask.done
      save(state)
    },
    moveSubtask: (state, { payload }) => {
      const from = state.lists[payload.fromList].items[payload.fromItem]
      const to = state.lists[payload.toList].items[payload.toItem]

      const [subtask] = from.subtasks.splice(payload.fromIndex, 1)
      to.subtasks.splice(payload.toIndex, 0, subtask)

      save(state)
    },
    // DRAG AND DROP HANDLERS -------------
    moveCard: (state, { payload }) => {
      var stateCopy = state
      var item = state.lists[payload.fromList].items[payload.fromIndex]

      stateCopy.lists[payload.fromList].items.splice(payload.fromIndex, 1)
      stateCopy.lists[payload.toList].items.splice(payload.toIndex, 0, item)

      state = stateCopy
      save(state)
    },
  }
})

export const {
  addNewItem,
  importItems,
  deleteItem,
  editItem,
  moveCard,
  toggleSubtasks,
  addNewSubtask,
  deleteSubtask,
  toggleSubtaskDone,
  moveSubtask
} = slice.actions

export const state = ({ lists }: RootState) => lists

export default slice.reducer
