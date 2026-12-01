// declaring variables for all kinds of food from the html 
let chinese = document.querySelector('#chinese');
let korean = document.querySelector('#korean');

let italian = document.querySelector('#italian');
let british = document.querySelector('#british');
let canadian = document.querySelector('#canadian');
let mexican = document.querySelector('#mexican');
let russian = document.querySelector('#russian');
// food empty container
let food = document.querySelector('.food');


// fetching the data : mealdb api
// globa variable
let receipe;

const fetchdata = async (area) => {
    const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}  `);

    // so that data comes in a proper way 
    const data = await api.json();
    // the meals came from the array name of the api on the console 
    receipe = data.meals;
    console.log("my recepie =", receipe);

    showdata(receipe);
}
// default to show 
fetchdata('chinese');


// showing some of the items from the api 
// the food here comes the api 
let showdata = (items) => {

    // fetching the images and the meal name from the api 
    food.innerHTML = items.map((meal) =>
        `<div style="text-align :center">
        <div> 
        <img src= ${meal.strMealThumb} class="img"/>
        </div> 
        <h4 style="margin:10px">${meal.strMeal}</h4>
        </div>`
    ).join(" ");

}
//event listener for the button 


// chinese cusine
chinese.addEventListener('click', () => {
    fetchdata('chinese');
})


// italian cusine
italian.addEventListener('click', () => {
    fetchdata('italian');
})

// korean cusine
korean.addEventListener('click', () => {
    fetchdata('korean');
})

// british cusine
british.addEventListener('click', () => {
    fetchdata('british');
})


// mexican cusine
mexican.addEventListener('click', () => {
    fetchdata('mexican');
})

// canadian cusine
canadian.addEventListener('click', () => {
    fetchdata('canadian');
})

// russian cusine
russian.addEventListener('click', () => {
    fetchdata('russian');
})

// for search bar 
// we use the api for serach by food name  and take the word from the serach bar and filter or serach in the api 
const search = () => {
    let input = document.querySelector('#search');

    input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter") {
            let inputval = input.value;
            console.log(inputval);
            const api = await fetch(`https:\\www.themealdb.com/api/json/v1/1/search.php?s=${inputval}`);

            const data = await api.json();

            receipe = data.meals;
            console.log("my recepie =", receipe);

            showdata(receipe);
        }
    });
};

search();