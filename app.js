import { learnMovies } from "./api.js"


async function finalLearnFilm (searchWord){
     const grid = document.querySelector('#moviesGrid')

try{
    const nameFilm = await learnMovies(searchWord)
    const { Search: movise } = nameFilm

    if(!movise){
        throw new Error('Фильм не найден')
    }
    
    const grid = document.querySelector('#moviesGrid')
    grid.innerHTML = ''
    
    for (let { Title , Year , Poster } of movise){
    grid.innerHTML += 
    `<div>
        <img src = '${Poster}'>
        <h3>${Title}</h3>
            <p>Год: ${Year}</p>
    </div>`
        }
    } catch (error){
        grid.innerHTML =
        `<p>${error.message}</p>`
        
    }
}

const btn = document.querySelector('#searchBtn')
const input = document.querySelector('#searchInput')

btn.addEventListener('click' , function (){
    finalLearnFilm(input.value)
})