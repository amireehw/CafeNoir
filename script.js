
//Start Game function

function StartGame(){

    // Once button is clicked, the start game elements go invisible and cafe elements are visible. 


}


//Take Order function

function TakeOrder(){


}


//Prepare Order Function

function PrepareOrder(){



}

//Compare order function

function SubmitOrder(){

    const confirm = document.getElementById("order-submission");
    const yes = document.getElementById("yes-submit");
    const no = document.getElementById("no-submit");

    no.addEventListener("click", function(e){
        confirm.hidden = true

        });
    yes.addEventListener("click", function(e){

        sessionStorage.setItem('submitted_order', completedorder);

        console.log(sessionStorage.getItem('submitted_order'));
        });


}







