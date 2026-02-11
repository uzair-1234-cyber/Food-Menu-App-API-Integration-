
let rightsidebar = document.querySelector(".recipe")

function getingdata() {
    let searchintent = document.querySelector(".search__field")
    fetching(searchintent.value)
    }

 async function fetching(searchintent) {
        let apiurl = await fetch(`https://forkify-api.jonas.io/api/v2/recipes?search=${searchintent}`)
        let data = await apiurl.json()  
        console.log(data);
        HTMLUI(data)

}


let HTMLUI = (data) => {


    const {data:{recipes}} = data;
    
    let HTMLui = recipes.map((items) => {
         
        return `<li>
                    <a class="results__link results__link--active" href="#23456" >
                          <figure class="results__fig">
                            <img src=${items.image_url} alt="Test">
                          </figure>
                          <div class="results__data">
                            <h4 class="results__name" data-recipe-id=${items.id} >${items.title}</h4>
                            <p class="results__author">${items.publisher}</p>
                          </div>
                       </a>
                  </li>`
    });

    document.querySelector(".results__list").innerHTML = HTMLui.join("")
}

 const particularItemDetails = async (elem) => {

            let particularApiUrl = await fetch(`https://forkify-api.jonas.io/api/v2/recipes/${elem}`)
            let particularData = await particularApiUrl.json()
            mainuihandler(particularData)
          }


          function mainuihandler  (particularData) {
             const {data} = particularData;
             const {recipe} = data;

             rightsidebar.innerHTML =      
             
             `<figure class="recipe__fig">
                <img src=${recipe.image_url} alt="Tomato" class="recipe__img">
                <h1 class="recipe__title">
                    <span>${recipe.title}</span>
                </h1>
            </figure>
            <div class="recipe__details">
                <div class="recipe__info">
                    <svg class="recipe__info-icon">
                        <use href="img/icons.svg#icon-stopwatch"></use>
                    </svg>
                    <span class="recipe__info-data recipe__info-data--minutes">${recipe.cooking_time}</span>
                    <span class="recipe__info-text"> minutes</span>
                </div>
                <div class="recipe__info">
                    <svg class="recipe__info-icon">
                        <use href="img/icons.svg#icon-man"></use>
                    </svg>
                    <span class="recipe__info-data recipe__info-data--people">${recipe.servings}</span>
                    <span class="recipe__info-text"> servings</span>

                    <div class="recipe__info-buttons">
                        <button class="btn-tiny">
                            <svg>
                                <use href="img/icons.svg#icon-circle-with-minus"></use>
                            </svg>
                        </button>
                        <button class="btn-tiny">
                            <svg>
                                <use href="img/icons.svg#icon-circle-with-plus"></use>
                            </svg>
                        </button>
                    </div>

                </div>
                <button class="recipe__love">
                    <svg class="header__likes">
                        <use href="img/icons.svg#icon-heart-outlined"></use>
                    </svg>
                </button>
            </div>



            <div class="recipe__ingredients">
                        <li>${recipe.ingredients?.[0]?.description}</li>
                        <li>${recipe.ingredients?.[1]?.description}</li>
                        <li>${recipe.ingredients?.[2]?.description}</li>
                        <li>${recipe.ingredients?.[3]?.description}</li>
                        <li>${recipe.ingredients?.[4]?.description}</li>
                        <li>${recipe.ingredients?.[5]?.description}</li>
                        <li>${recipe.ingredients?.[6]?.description}</li>
                        <li>${recipe.ingredients?.[7]?.description}</li>
                        <li>${recipe.ingredients?.[8]?.description}</li>
                        <li>${recipe.ingredients?.[9]?.description}</li>
                        <li>${recipe.ingredients?.[10]?.description}</li>
                        <li>${recipe.ingredients?.[11]?.description}</li>
                        <li>${recipe.ingredients?.[12]?.description}</li>
                        <li>${recipe.ingredients?.[13]?.description}</li>
                        <li>${recipe.ingredients?.[14]?.description}</li>
                        <li>${recipe.ingredients?.[15]?.description}</li>
                         <li>${recipe.ingredients?.[16]?.description}</li>
                </ul>

                <button class="btn-small recipe__btn">
                    <svg class="search__icon">
                        <use href="img/icons.svg#icon-shopping-cart"></use>
                    </svg>
                    <span>Add to shopping list</span>
                </button>
            </div>

            <div class="recipe__directions">
                <h2 class="heading-2">How to cook it</h2>
                <p class="recipe__directions-text">
                    This recipe was carefully designed and tested by
                    <span class="recipe__by">${recipe.publisher}</span>. Please check out directions at their website.
                </p>
                <a class="btn-small recipe__btn" href=${recipe.source_url} target="_blank">
                    <span>Directions</span>
                    <svg class="search__icon">
                        <use href="img/icons.svg#icon-triangle-right"></use>
                    </svg>

                </a>
            </div>`
             
          }
            const ClickHandler = (e) => {
                  const card = e.target.closest(".results__name");

  if (!card) return; 

  const recipeId = card.dataset.recipeId;
//   console.log("Clicked recipe id:", recipeId);


  particularItemDetails(recipeId);
            }




document.addEventListener("click",(e) => {
    ClickHandler(e)
});
