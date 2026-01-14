const URL =
"https://iskarr.github.io/austindonovan.github.io/api/business.json";

let cards = document.querySelector("div.cards");
let para = document.createElement("p");

fetch(URL)
.then((response) => response.json())
.then((jsObject) => {
let business = jsObject.business;

for (let i = 0; i < business.length; i++) {
// console.log(business[i].name);
console.log(business[i].name)
// You must include your javascript below to display the following information:
// 1. business names, 2.business image,
// 3. business locations, 4. business descriptions
// Here is an example for the name to start you off.

// Creates card and places business name in h2 element
let card = document.createElement("section");
// Adds a classname to the section element above
card.className = "card";

let img = document.createElement("img");
img.src = business[i].imageurl
img.alt = "This is a picture of ${business.[i].name} logo"
card.appendChild(img) 

document.querySelector("div.cards").appendChild(card);
let h2 = document.createElement("h2");
h2.textContent = business[i].name;
card.appendChild(h2);
let location = document.createElement("p");
location.className = "address"
location.textContent = business[i].address;
card.appendChild(location)

let description = document.createElement("p");
description.className = "description"
description.textContent = business[i].description;
card.appendChild(description)

// Create the image location, you can look up how to add image using javascript

// Include a business location

// Include a business Description
}
});