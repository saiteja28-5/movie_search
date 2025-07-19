



let api="http://www.omdbapi.com/?apikey=bebcee7f&t="
let title =document.getElementById("title")
let director =document.getElementById("director")
let Year =document.getElementById("Year")
let Released =document.getElementById("Released")
let Genre =document.getElementById("Genre")
let Writer =document.getElementById("Writer")
let Actors =document.getElementById("Actors")
let Plot =document.getElementById("Plot")
let Language =document.getElementById("Language")
let Awards =document.getElementById("Awards")

let Poster =document.getElementById("Poster")


function searchMovie() {
    let movieName=document.getElementById("movieName")
    let query=api+movieName.value
    fetch(query).then((data)=>{
        return data.json()
        }).then((data)=>{
        title.innerText=data.Title;
        director.innerText=data.Director;
        Year.innerText=data.Year;
        Released.innerText=data.Released;
        Genre.innerText=data.Genre;
        Writer.innerText=data.Writer;
       Actors.innerText=data.Actors;
       Plot.innerText=data.Plot;
       Language.innerText=data.Language;
       Awards.innerText=data.Awards;
     
      Poster.src=data.Poster;
       


    })
}