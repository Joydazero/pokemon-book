import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

const CardContainer = styled.section`
    width:150px;
    border:1px solid gray;
    display:flex;
    justify-content: center;
    align-items:center;
    gap:10px;
    margin-bottom:10px;
    border-radius:10px; 
    flex-direction: column;

    img{
        width:120px;
    }
`

export function Card({ pokemon }) {
    const navigate = useNavigate()
    return (
        <CardContainer onClick={ () => navigate(`/detail/${pokemon.id}`)}>
            <img src={pokemon.front} alt="" />
            <div>{pokemon.name}</div>
        </CardContainer>
    )
}