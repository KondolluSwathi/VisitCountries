import {
  ItemContainer,
  ItemImage,
  NameAndButtonContainer,
  CountryName,
  RemoveButton,
} from './styledComponents'

const VisitedCountry = props => {
  const {countryDetails, removeCountry} = props
  const {imageUrl, id, name} = countryDetails

  const onClickDelete = () => {
    removeCountry(id)
  }

  return (
    <ItemContainer>
      <ItemImage alt="thumbnail" src={imageUrl} />
      <NameAndButtonContainer>
        <CountryName>{name}</CountryName>
        <RemoveButton type="button" onClick={onClickDelete}>
          Remove
        </RemoveButton>
      </NameAndButtonContainer>
    </ItemContainer>
  )
}

export default VisitedCountry
