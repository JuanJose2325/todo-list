import styled from 'styled-components'
import { colors } from '../../styles/global'

export const Container = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;

  padding: 5px 0 5px 40px;
  border-bottom: 1px ${colors.color + '25'} solid;

  p {
    width: 100%;
    font-size: 15px;
    font-weight: 400;
    padding-left: 8px;
    word-break: break-word;
  }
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
