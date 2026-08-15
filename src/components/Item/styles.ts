import styled from 'styled-components'
import { colors } from '../../styles/global'

export const Container = styled.li`
  display: flex;
  flex-direction: column;
  border-bottom: 2px ${colors.color + '40'} solid;
`

export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 0 8px 8px;
  cursor: grab;

  p {
    width: 100%;
    font-size: 20px;
    font-weight: 500;
    padding-left: 10px;
    word-break: break-word;
  }
`

export const Toggle = styled.button<{ $isOpen: boolean }>`
  display: flex;
  align-items: center;
  gap: 2px;

  height: 30px;
  padding: 0 4px;
  margin-left: 4px;
  background: none;
  border: none;
  border-radius: 0;

  svg {
    transition: transform 0.2s;
    transform: rotate(${({ $isOpen }) => $isOpen ? '90deg' : '0deg'});
  }

  span {
    font-size: 12px;
    font-weight: 700;
    opacity: 0.7;
  }
`

export const Buttons = styled.div`
  display: flex;
  gap: 10px;
  padding: 0 10px;

  button {
    height: 40px;
    width: 20px;
    background: none;
    border: none;
    border-radius: 0;
  }
`

export const Subtasks = styled.div`
  display: flex;
  flex-direction: column;
  padding: 0 0 10px;
  cursor: default;

  ul {
    min-height: 0;
  }
`

export const AddSubtaskButton = styled.button`
  align-self: center;
  width: calc(100% - 60px);
  max-width: 300px;
  margin-top: 10px;
  padding: 6px 0;

  background: ${colors.background};
  border: none;
  border-radius: 0.75rem;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.3);

  p {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 700;
    text-transform: uppercase;
  }
`
