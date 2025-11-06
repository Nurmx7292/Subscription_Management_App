import styled from 'styled-components'
import React from 'react'

type ErrorProps = {
  message: string
}

export const Error: React.FC<ErrorProps> = ({ message }) => (
  <StyledError>{message}</StyledError>
)

const StyledError = styled.div`
  width: 100%;
  min-height: 100px;
  color: #c62828;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
`;
