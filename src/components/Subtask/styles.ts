import styled from 'styled-components'
import { colors } from '../../styles/global'

export const Container = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;

  padding: 5px 0 5px 32px;
  border-bottom: 1px ${colors.color + '25'} solid;
  cursor: grab;
`

export const Check = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  height: 26px;
  width: 22px;
  background: none;
  border: none;
  border-radius: 0;
`

export const Content = styled.p<{ $done: boolean }>`
  width: 100%;
  font-size: 15px;
  font-weight: 400;
  padding-left: 8px;
  word-break: break-word;

  text-decoration: ${({ $done }) => $done ? 'line-through' : 'none'};
  opacity: ${({ $done }) => $done ? 0.55 : 1};
`

export const Buttons = styled.div`
  display: flex;
  gap: 8px;
  padding: 0 10px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;

    height: 28px;
    width: 18px;
    background: none;
    border: none;
    border-radius: 0;
  }
`
