import {createAsyncThunk} from "@reduxjs/toolkit" ;

export const fetchMultiplePokemonById = createAsyncThunk(
    'pokemon/fetchMultiplePokemonById',
    async ( maxPokemonId ) => {
        const numberArray = Array.from( { length: maxPokemonId }, ( _ ,i ) =>  i + 1 )    
        const fetchAPI = async( pokemonId ) =>{

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}`)
        const data = await response.json()
        

        const pokemonDate = {
            id : pokemonId,
            name : data.names.find( el => el.language.name === 'ko').name,
            description : data.flavor_text_entries.find( el => el.language.name === 'ko').flavor_text,
            front : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`,
            back : `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${pokemonId}.png`
        }
        return pokemonDate;
        }

        return await Promise.all( numberArray.map( (el) => fetchAPI( el) ))
        
        // 데이터-네임에- 찾아줌 어떤걸? 엘리먼트 중에 랭귀지가 네임인 것인데 한국으로 되어있는 일치 되어있는 것들.
        
    }
)
