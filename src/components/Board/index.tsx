import { Container } from './styles'

import { List } from '../List';

import { DragDropContext } from 'react-beautiful-dnd';

import { useSelector, useDispatch } from 'react-redux'
import { moveCard, moveSubtask, state } from '../../Store/sliceLists';
import { useEffect } from 'react';

export const Board = () => {
  const { lists } = useSelector(state)

  const dispatch = useDispatch()

  // subtask droppables are identified as "sub:<listIndex>:<itemIndex>"
  const parseSubtaskDroppable = (droppableId: string) => {
    const [, listIndex, itemIndex] = droppableId.split(':')
    return { listIndex: Number(listIndex), itemIndex: Number(itemIndex) }
  }

  const handleDropEnd = (result: any) => {
    const { destination, source, type } = result

    if (!destination) return

    if (type === 'SUBTASK') {
      const from = parseSubtaskDroppable(source.droppableId)
      const to = parseSubtaskDroppable(destination.droppableId)

      dispatch(moveSubtask({
        fromList: from.listIndex,
        fromItem: from.itemIndex,
        fromIndex: source.index,
        toList: to.listIndex,
        toItem: to.itemIndex,
        toIndex: destination.index
      }))
      return
    }

    dispatch(moveCard({
      fromList: Number(source.droppableId),
      toList: Number(destination.droppableId),
      fromIndex: source.index,
      toIndex: destination.index
    }))
  }

  useEffect(() => {
    if (lists[0].items.length > 0) {
      document.title = `(${lists[0].items.length}) To do list`;
    } else {
      document.title = `To do list`;
    }
  })

  return (
    <Container>
      <DragDropContext onDragEnd={handleDropEnd}>
        {
          lists.map((data, index) =>
            <List key={index} data={data} listIndex={index} />
          )
        }
      </DragDropContext>
    </Container>
  )
}