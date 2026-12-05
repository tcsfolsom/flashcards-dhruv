let listofdecks = []
let decks = [JSON.parse(localStorage.getItem("listofdecks"))];

let queryString = window.location.search;
let urlParams = new URLSearchParams(queryString);
let deckname = urlParams.get("deck_name");
let flashcardarray = JSON.parse(localStorage.getItem(deckname));
let diven = document.getElementById("diven giv")
let given = document.getElementsByClassName("given")
given.textContent = whicharray[0][0]; 
diven.appendChild(given);