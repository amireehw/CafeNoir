

const submitorderbutton = document.getElementById("submit-order");
const selectmug = document.getElementById("select-mug");
const usecoffeemachine = document.getElementById("select-coffee-machine");
const selectmilk = document.getElementById("select-milk");
const selectsugar = document.getElementById("select-sugar");
const selectvanilla = document.getElementById("select-vanilla");
const selectchocolate = document.getElementById("select-chocolate");

function OrderPreparation(){

    let submitted = false;
    let completedorder = [];

    submitorderbutton.addEventListener("click", function(e) {
        confirm.hidden = false;
        submitted = true;
        return completedorder, submitted
    });
    selectmug.addEventListener("click", function(e) {
        completedorder.push("mug")
        console.log(completedorder)
    });
    usecoffeemachine.addEventListener("click", function(e) {
        completedorder.push("coffee machine")
        console.log(completedorder)
       });
    selectmilk.addEventListener("click", function(e) {
        completedorder.push("milk")
        console.log(completedorder)
    });
    selectsugar.addEventListener("click", function(e) {
        completedorder.push("sugar")
        console.log(completedorder)
    });
    selectvanilla.addEventListener("click", function(e) {
        completedorder.push("vanilla syrup")
        console.log(completedorder)
    });
    selectchocolate.addEventListener("click", function(e) {
        completedorder.push("chocolate syrup")
        console.log(completedorder)
    });
    
};


function CheckCorrectness(){

    if (submitted == false){

        let order_details_div = document.createElement("div");
        order_details_div.className = "order-details-div";

        let order_details_text = document.createElement("p");
        order_details_text.className = "order-details-text"
        order_details_text.textContent = `Your customer is, ${ordercombo[0]} and they want ${ordercombo[1]}`;


    }
    else if (submitted == true){

        console.log(completedorder);
        console.log(ordercombo[1]);

        if (completedorder == recipes.get(ordercombo[1])){

            console.log("recipe is correct!");

        }
        else{
            console.log("recipe is incorrect.")

        }
        //After submission, check if recipe matches the list from created order. If not, order is wrong. 


    }



}







