
const recipes = new Map();

recipes.set("Black coffee", ["mug, coffee machine"]);
recipes.set("Cafe mocha", ["mug, coffee machine, chocolate syrup"]);
drinks = Array.from(recipes.keys())

const customers = new Map();
customers.set("Frank",{regular_order: "Black coffee"});
customers.set("Poppy",{regular_order: null});
customers.set("Genevieve", {regular_order: null});


console.log(recipes)
console.log(drinks)
console.log(customers)

function randomizer(drinks, customers) {

    let order = null
    let customer = null
    let listed_customers = (Array.from(customers.keys()))
    console.log(listed_customers);

    let number = Math.floor(Math.random() * listed_customers.length);
    
    customer = listed_customers[number];
    console.log(number);
    console.log(customer);
    console.log(customers.get(customer).regular_order);
    
    if (customers.has(customer)){

        if (customers.get(customer).regular_order == null) {
            
            number = Math.floor(Math.random() * drinks.length);
            console.log(number);
            order = drinks[number];
            console.log(order)

        }
        else{
            order = customers.get(customer).regular_order
            console.log(order)
        }
    
    } else {
        return "Customer not found."
    }

    return [customer, order]


}

let ordercombo = randomizer(drinks, customers)

console.log(ordercombo)






