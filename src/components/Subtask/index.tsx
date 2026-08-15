import { Container, Buttons } from './styles'

import { useDispatch } from 'react-redux'
import { deleteSubtask } from '../../Store/sliceLists'
import { editModal } from '../../Store/sliceModals'

import { FaRegEdit, FaRegTrashAlt } from 'react-icons/fa'
import { GoDash } from 'react-icons/go'

interface SubtaskProps {
  listIndex: number
  itemIndex: number
  subtaskIndex: number
  subtask: {
    id: string
    content: string
  }
}

export const Subtask = ({ listIndex, itemIndex, subtaskIndex, subtask }: SubtaskProps) => {
  const dispatch = useDispatch()

  const handleDeleteSubtask = () => {
    dispatch(deleteSubtask({ listIndex, index: itemIndex, subtaskIndex }))
  }

  const openEditModal = () => {
    dispatch(editModal({ listIndex, index: itemIndex, subtaskIndex, value: subtask.content }))
  }

  return (
    <Container>
      <GoDash size={16} />
      <p>{subtask.content}</p>
      <Buttons>
        <button onClick={openEditModal} title='edit subtask'>
          <FaRegEdit size={16} />
        </button>
        <button onClick={handleDeleteSubtask} title='delete subtask'>
          <FaRegTrashAlt size={14} />
        </button>
      </Buttons>
    </Container>
  )
}
