import { createSlice } from '@reduxjs/toolkit'
import { edit } from './sliceLists'
import { RootState } from '.'

interface State {
  newItemModal: boolean
  editModal: boolean
  configModal: boolean
  newSubtaskModal: boolean
  sessionModal: boolean
}

export const newSubtask = {
  listIndex: 0,
  itemIndex: 0,
  itemContent: ''
}

export const sessionEdit = {
  mode: 'add' as 'add' | 'rename',
  id: '',
  name: ''
}

const initialState: State = {
  newItemModal: false,
  editModal: false,
  configModal: false,
  newSubtaskModal: false,
  sessionModal: false
}

const slice = createSlice({
  name: 'modals',
  initialState,
  reducers: {
    newItemModal: (state) => {
      return { ...state, newItemModal: !state.newItemModal }
    },
    editModal: (state, { payload }) => {
      edit.listIndex = payload.listIndex
      edit.itemIndex = payload.index
      edit.subtaskIndex = payload.subtaskIndex ?? null
      edit.value = payload.value
      return {
        ...state,
        editModal: !state.editModal
      }
    },
    configModal: (state) => {
      return { ...state, configModal: !state.configModal }
    },
    newSubtaskModal: (state, { payload }) => {
      if (payload) {
        newSubtask.listIndex = payload.listIndex
        newSubtask.itemIndex = payload.index
        newSubtask.itemContent = payload.itemContent
      }
      return { ...state, newSubtaskModal: !state.newSubtaskModal }
    },
    sessionModal: (state, { payload }) => {
      if (payload) {
        sessionEdit.mode = payload.mode
        sessionEdit.id = payload.id ?? ''
        sessionEdit.name = payload.name ?? ''
      }
      return { ...state, sessionModal: !state.sessionModal }
    }
  }
})

export const { newItemModal, editModal, configModal, newSubtaskModal, sessionModal } = slice.actions

export const modals = ({ modals }: RootState) => modals

export default slice.reducer
