import styled from 'styled-components'

export const MainContainer = styled.div`
  background-color: #161625;
  min-height: 100vh;
  padding: 30px;
  display: flex;
  flex-direction: column;
  color: #ffffff;
`

export const Heading = styled.h1`
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #f8fafc;
`

export const CountriesContainer = styled.ul`
  background-color: #1f1f2f;
  list-style-type: none;
  padding: 0;
  margin: 0 0 40px 0;
  border-radius: 6px;
  max-height: 280px;
  overflow-y: auto;
  border: 1px solid #f1f5f9;

  /* Scrollbar styling */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background-color: #3b3b4d;
    border-radius: 4px;
  }
`

export const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 15px;

  &:last-child {
    border-bottom: none;
  }
`

export const Name = styled.p`
  margin: 0;
  font-size: 16px;
  color: #f8fafc;
  font-weight: 500;
`

export const Button = styled.button`
  background-color: #3b82f6;
  color: #ffffff;
  border: none;
  padding: 6px 14px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;

  &:hover {
    background-color: #2563eb;
  }
`

export const Text = styled.p`
  color: #94a3b8;
  font-size: 14px;
  font-weight: 500;
`

export const EmptyListDescription = styled.p`
  font-size: 25px;
  color: #94a3b8;
  text-align: center;
`

export const VisitedCountriesContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin-top: 20px;

  display: flex;
  flex-wrap: wrap;
  gap: 18px;
`
