
const recipes = new Map();

recipes.set("Black coffee", ["mug", "coffee machine"]);
recipes.set("Cafe mocha", ["mug", "coffee machine", "chocolate syrup"]);
drinks = Array.from(recipes.keys())

const customers = new Map();
customers.set("Frank",{regular_order: "Black coffee"});
customers.set("Poppy",{regular_order: null});
customers.set("Genevieve", {regular_order: null});


function randomizer(drinks, customers) {

    if (sessionStorage.getItem('customer')){
        return sessionStorage.getItem('customer') , sessionStorage.getItem('order')
    }
    else{

        let order = null
        let customer = null
        let listed_customers = (Array.from(customers.keys()))
    
        let number = Math.floor(Math.random() * listed_customers.length);
        
        customer = listed_customers[number];
        
        if (customers.has(customer)){
    
            if (customers.get(customer).regular_order == null) {
                
                number = Math.floor(Math.random() * drinks.length);
                order = drinks[number];
    
    
            }
            else{
                order = customers.get(customer).regular_order
    
            }
        
        } else {
            return "Customer not found."
        }


    }
    
        
    return [customer, order]

}

let ordercombo = randomizer(drinks, customers)
sessionStorage.setItem('customer', ordercombo[0]);
sessionStorage.setItem('order', ordercombo[1]);
console.log(sessionStorage.getItem('customer'))
console.log(sessionStorage.getItem('order'))











