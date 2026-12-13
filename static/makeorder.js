

const submitorderbutton = document.getElementById("submit-order");
const selectmug = document.getElementById("select-mug");
const usecoffeemachine = document.getElementById("select-coffee-machine");
const selectmilk = document.getElementById("select-milk");
const selectsugar = document.getElementById("select-sugar");
const selectvanilla = document.getElementById("select-vanilla");
const selectchocolate = document.getElementById("select-chocolate");

function OrderPreparation(){

    let completedorder = [];

    submitorderbutton.addEventListener("click", function(e) {
        console.log("The function has ended.");
        confirm.hidden = false;
        return completedorder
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

console.log(OrderPreparation())










