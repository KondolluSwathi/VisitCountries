import Styled from 'styled-components'

export const ItemContainer = Styled.li`
background-color: ##1f1f2f;
list-style-type:none;
font-family:"Roboto";
width:250px;
height:250px;
margin-bottom:10px;
`
export const ItemImage = Styled.img`
width:250px;
height:190px;
`
export const NameAndButtonContainer = Styled.div`
display:flex;
justify-content:space-between;
align-items:center;
padding:10px;
`
export const CountryName = Styled.p`
color:#cbd5e1;
font-size:15px;
font-weight:500;
`
export const RemoveButton = Styled.button`
color:#cbd5e1;
border:1px solid #cbd5e1;
background-color:transparent;
border-radius:6px;
font-size:14px;
font-weight:500;
height:30px;
`
