import styled from 'styled-components'
import { colors } from '../../styles/global'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  height: 100%;
  padding: 0 5px;
  text-align: center;

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;

    text-transform: uppercase;
    background: ${colors.background};
    border-radius: 15px 15px 0 0;
    padding: 20px;

    button {
      display: flex;
      background: none;
      border: none;
    }
  }

  footer {
    height: 10px;
    border-radius: 0 0 15px 15px;
    background: ${colors.background};
  }
`

export const Box = styled.div`
  max-width: 350px;
  width: 100%;
  border-radius: 15px;
`

export const Body = styled.div`
  background: ${colors.glass};
  padding: 30px 10px 20px;

  div{
    width: 100%;
  }

  input {
    font-size: 20px;
    padding: 0 20px;
    width: 100%;
    height: 50px;
  }

  span {
    display: block;
    padding-bottom: 12px;
    font-size: 14px;
    opacity: 0.7;
  }

  textarea {
    width: 100%;
    height: 180px;
    padding: 10px;
    resize: none;

    font-family: monospace;
    font-size: 14px;
    text-align: left;
    color: ${colors.color};

    border: none;
    outline: none;
    border-radius: 0.75rem;
    background: ${colors.background};
    filter: brightness(1.05);

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background: #fff5;
    }
  }
`

export const Error = styled.p`
  padding-top: 12px;
  font-size: 14px;
  font-weight: 700;
  text-transform: uppercase;
`

export const IconButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  height: 30px;
  width: 30px;
  background: none;
  border: none;
  border-radius: 0;
`

export const Buttons = styled.div<{ $single?: boolean }>`
  display: flex;
  justify-content: ${({ $single }) => $single ? 'center' : 'space-between'};
  flex-wrap: wrap;

  background: ${colors.glass};
  padding: 10px 10px 30px;

  button {
    text-transform: uppercase;
    padding: 8px 15px;
    font-size: 18px;
  }
`

