import { Container, Row, Toggle, Buttons, Subtasks, AddSubtaskButton } from './styles'

import { useDispatch, useSelector } from 'react-redux'
import { deleteItem, toggleSubtasks, state } from '../../Store/sliceLists'
import { editModal, newSubtaskModal } from '../../Store/sliceModals'

import { Subtask } from '../Subtask'

import { FaCaretRight, FaRegEdit, FaRegTrashAlt } from 'react-icons/fa'
import { BsList } from 'react-icons/bs'

import { Draggable, DraggableProvided } from 'react-beautiful-dnd'

interface itemProps {
  index: number
  listIndex: number
  listItem: {
    id: string
    content: string
    subtasks?: {
      id: string
      content: string
    }[]
  }
}

export const Item = ({ index, listIndex, listItem }: itemProps) => {
  const { expandedItems } = useSelector(state)

  const dispatch = useDispatch()

  const isOpen = expandedItems.includes(listItem.id)
  const subtasks = listItem.subtasks ?? []

  const handleDeleteItem = (listIndex: number, index: number) => {
    dispatch(deleteItem({ listIndex, index }))
  }

  const openEditModal = () => {
    dispatch(editModal({ listIndex, index, value: listItem.content }))
  }

  const openNewSubtaskModal = () => {
    dispatch(newSubtaskModal({ listIndex, index, itemContent: listItem.content }))
  }

  const handleToggleSubtasks = () => {
    dispatch(toggleSubtasks(listItem.id))
  }

  return (
    <Draggable key={listItem.id} draggableId={listItem.id} index={index} >
      {(provided: DraggableProvided) => (
        <Container
          {...provided.dragHandleProps}
          {...provided.draggableProps}
          ref={provided.innerRef}
          style={{ ...provided.draggableProps.style }}
        >
          <Row>
            <BsList size={24} />
            <Toggle
              onClick={handleToggleSubtasks}
              $isOpen={isOpen}
              title={isOpen ? 'hide subtasks' : 'show subtasks'}
            >
              <FaCaretRight size={18} />
              {subtasks.length > 0 && <span>{subtasks.length}</span>}
            </Toggle>
            <p>
              {listItem.content}
            </p>
            <Buttons>
              <button onClick={openEditModal} title='edit item'>
                <FaRegEdit size={22} />
              </button>
              <button onClick={() => handleDeleteItem(listIndex, index)} title='delete item'>
                <FaRegTrashAlt size={20} />
              </button>
            </Buttons>
          </Row>
          {
            isOpen &&
            <Subtasks>
              <ul>
                {
                  subtasks.map((subtask, subtaskIndex) =>
                    <Subtask
                      key={subtask.id}
                      subtask={subtask}
                      subtaskIndex={subtaskIndex}
                      itemIndex={index}
                      listIndex={listIndex}
                    />
                  )
                }
              </ul>
              <AddSubtaskButton onClick={openNewSubtaskModal}>
                <p>new subtask</p>
              </AddSubtaskButton>
            </Subtasks>
          }
        </Container >
      )}
    </Draggable >
  )
}
