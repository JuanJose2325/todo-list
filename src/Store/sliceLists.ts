import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '.'
import { idGenerator } from '../idGenerator'

export interface Subtask {
  id: string
  content: string
}

export interface ListItem {
  id: string
  content: string
  subtasks: Subtask[]
}

interface Lists {
  title: string
  items: ListItem[]
}

interface State {
  lists: Lists[]
  // ids of the items showing their subtasks (not saved, every item starts closed)
  expandedItems: string[]
}

interface SavedState {
  lists: Lists[]
}

export const edit = {
  listIndex: 0,
  itemIndex: 0,
  subtaskIndex: null as number | null,
  value: ''
}

const defaultLists: Lists[] = [
  { title: 'todo', items: [] },
  { title: 'doing', items: [] },
  { title: 'done', items: [] }
]

// items saved before the subtasks feature don't have the "subtasks" key
const loadLists = (): Lists[] => {
  const localStorageState = localStorage.getItem('@lists')

  if (!localStorageState) return defaultLists

  try {
    const savedState: SavedState = JSON.parse(localStorageState)

    return savedState.lists.map(list => ({
      ...list,
      items: list.items.map(item => ({ ...item, subtasks: item.subtasks ?? [] }))
    }))
  } catch {
    return defaultLists
  }
}

const initialState: State = {
  lists: loadLists(),
  expandedItems: []
}

const save = (state: State) => {
  localStorage.setItem('@lists', JSON.stringify({ lists: state.lists }))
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

      item.subtasks.push({ id: idGenerator(), content: payload.value })
      save(state)
    },
    deleteSubtask: (state, { payload }) => {
      state.lists[payload.listIndex].items[payload.index].subtasks.splice(payload.subtaskIndex, 1)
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
  deleteItem,
  editItem,
  moveCard,
  toggleSubtasks,
  addNewSubtask,
  deleteSubtask
} = slice.actions

export const state = ({ lists }: RootState) => lists

export default slice.reducer
