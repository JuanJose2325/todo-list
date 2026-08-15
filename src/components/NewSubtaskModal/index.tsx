import { useState } from 'react'

import { useDispatch } from 'react-redux'
import { addNewSubtask } from '../../Store/sliceLists'
import { newSubtaskModal, newSubtask } from '../../Store/sliceModals'

import { Container, Box, Body, Buttons } from './styles'
import { FaArrowLeft, FaPlus } from 'react-icons/fa'

export const NewSubtaskModal = () => {
  const [value, setValue] = useState('')

  const dispatch = useDispatch()

  const closeNewSubtaskModal = () => {
    dispatch(newSubtaskModal(null))
  }

  const handleNewSubtask = (e: any) => {
    setValue(e.target.value)
  }

  const addNewSubtaskFunction = () => {
    if (value) {
      dispatch(addNewSubtask({
        listIndex: newSubtask.listIndex,
        index: newSubtask.itemIndex,
        value
      }))
      closeNewSubtaskModal()
    }
  }

  const handleKeyDown = (e: any) => {
    if (e.key === 'Enter') {
      addNewSubtaskFunction()
    }
  }

  return (
    <Container>
      <Box>
        <header>
          <button onClick={closeNewSubtaskModal}>
            <FaArrowLeft size={20} />
          </button>
          <h1>add a subtask</h1>
          <FaPlus size={20} />
        </header>
        <Body>
          <span>{newSubtask.itemContent}</span>
          <input onKeyDown={handleKeyDown} autoFocus type="text" value={value} onChange={handleNewSubtask} />
        </Body>
        <Buttons>
          <button onClick={addNewSubtaskFunction}>
            add
          </button>
        </Buttons>
        <footer />
      </Box>
    </Container>
  )
}
