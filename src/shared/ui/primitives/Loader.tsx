import styled from 'styled-components'
import React from 'react'

type LoaderProps = {
  children?: React.ReactNode
}

export const Loader: React.FC<LoaderProps> = ({ children }) => (
  <StyledLoader>{children || 'Loading...'}</StyledLoader>
)

const StyledLoader = styled.div`
  width: 100%;
  min-height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #b0b0b0;
  font-size: 1.1rem;
`;
