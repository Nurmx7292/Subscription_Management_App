import styled from 'styled-components'
import React from 'react'

type EmptyProps = {
  children?: React.ReactNode
}

export const Empty: React.FC<EmptyProps> = ({ children }) => (
  <StyledEmpty>{children || 'No data'}</StyledEmpty>
)

const StyledEmpty = styled.div`
  width: 100%;
  min-height: 100px;
  color: #747474;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
`;
