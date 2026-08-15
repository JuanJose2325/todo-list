import { Container, Check, Content, Buttons } from './styles'

import { useDispatch } from 'react-redux'
import { deleteSubtask, toggleSubtaskDone } from '../../Store/sliceLists'
import { editModal } from '../../Store/sliceModals'

import { FaRegCheckSquare, FaRegEdit, FaRegSquare, FaRegTrashAlt } from 'react-icons/fa'
import { GoDash } from 'react-icons/go'

import { Draggable, DraggableProvided } from 'react-beautiful-dnd'

interface SubtaskProps {
  listIndex: number
  itemIndex: number
  subtaskIndex: number
  subtask: {
    id: string
    content: string
    done?: boolean
  }
}

export const Subtask = ({ listIndex, itemIndex, subtaskIndex, subtask }: SubtaskProps) => {
  const dispatch = useDispatch()

  const done = !!subtask.done

  const handleDeleteSubtask = () => {
    dispatch(deleteSubtask({ listIndex, index: itemIndex, subtaskIndex }))
  }

  const handleToggleDone = () => {
    dispatch(toggleSubtaskDone({ listIndex, index: itemIndex, subtaskIndex }))
  }

  const openEditModal = () => {
    dispatch(editModal({ listIndex, index: itemIndex, subtaskIndex, value: subtask.content }))
  }

  return (
    <Draggable key={subtask.id} draggableId={subtask.id} index={subtaskIndex}>
      {(provided: DraggableProvided) => (
        <Container
          {...provided.dragHandleProps}
          {...provided.draggableProps}
          ref={provided.innerRef}
          style={{ ...provided.draggableProps.style }}
        >
          <Check onClick={handleToggleDone} title={done ? 'mark as not done' : 'mark as done'}>
            {done ? <FaRegCheckSquare size={16} /> : <FaRegSquare size={16} />}
          </Check>
          <GoDash size={16} />
          <Content $done={done}>{subtask.content}</Content>
          <Buttons>
            <button onClick={openEditModal} title='edit subtask'>
              <FaRegEdit size={16} />
            </button>
            <button onClick={handleDeleteSubtask} title='delete subtask'>
              <FaRegTrashAlt size={14} />
            </button>
          </Buttons>
        </Container>
      )}
    </Draggable>
  )
}
