import styled from 'styled-components'
import { colors } from '../../styles/global'

export const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;

  height: 60px;
  text-align: center;
  background: ${colors.glass};
  padding: 4px 5px;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.5);
`

export const Session = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;

  flex: 1 1 0;
  min-width: 75px;
  padding-left: 5px;

  p {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    font-size: 1rem;
    font-weight: 500;
    text-align: left;
  }

  button {
    display: flex;
    flex-shrink: 0;
    background: none;
    border: none;
    border-radius: 0;
    padding: 4px;
  }
`

export const NewItem = styled.button`
  flex: 0 1 380px;
  min-width: 90px;
  padding: 10px 0;
  background: ${colors.background};
  border: none;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.3);

  overflow: hidden;

  p {
    font-size: 1.5rem;
    line-height: 2rem;
    font-weight: 700;
    text-transform: uppercase;
    white-space: nowrap;

    @media (max-width: 640px) {
      font-size: 1.2rem;
    }

    @media (max-width: 432px) {
      font-size: 1rem;
    }
  }
`

export const Side = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;

  flex: 1 1 0;
  min-width: max-content;

  button {
    display: flex;
    align-items: center;
    justify-content: center;

    height: 52px;
    width: 52px;
    flex-shrink: 0;

    @media (max-width: 640px) {
      height: 46px;
      width: 46px;
    }

    background: ${colors.background};
    border: none;
    box-shadow: 0 0 6px rgba(0, 0, 0, 0.3);
  }
`

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 5;
`

export const SessionsMenu = styled.div`
  position: absolute;
  right: 5px;
  bottom: 62px;
  z-index: 6;

  width: 240px;
  max-width: calc(100vw - 20px);
  border-radius: 15px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;

    text-transform: uppercase;
    background: ${colors.background};
    border-radius: 15px 15px 0 0;
    padding: 10px 15px;

    h1 {
      font-size: 1.2rem;
    }

    button {
      display: flex;
      background: none;
      border: none;
      border-radius: 0;
    }
  }

  ul {
    background: ${colors.glass};
    max-height: 240px;
    overflow-y: auto;

    &::-webkit-scrollbar {
      width: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background: #fff5;
    }
  }

  footer {
    height: 10px;
    border-radius: 0 0 15px 15px;
    background: ${colors.background};
  }
`

export const SessionButton = styled.button<{ $current: boolean }>`
  width: 100%;
  padding: 10px 15px;

  text-align: left;
  font-size: 1rem;
  font-weight: ${({ $current }) => $current ? 700 : 400};
  word-break: break-word;

  background: none;
  border: none;
  border-radius: 0;
  border-left: 4px ${({ $current }) => $current ? colors.color : 'transparent'} solid;
`
