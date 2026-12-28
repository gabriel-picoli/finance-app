import styled from "styled-components"

export const FilterRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing["3"]};
  align-items: end;
  margin-bottom: ${({ theme }) => theme.spacing["5"]};

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: minmax(220px, 280px) minmax(280px, 1fr);
  }
`
