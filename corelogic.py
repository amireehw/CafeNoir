import random
import json

#data structure/database for customers

#//data structure/database for order : ingredients

#//order mapped to customers

regular_order = None
recipes = {"Black coffee": ["mug, coffee machine"], "Cafe mocha": ["mug, coffee machine, chocolate syrup"]}
drinks = list(recipes)
customers = {"Frank" : {regular_order: "Black coffee"}, 
             "Poppy" : {regular_order: None},
             "Genevieve" : {regular_order: None}
             }
ingredients = ["mug"]

#//Randomizes what order the customer wants if they don't have a regular order. 

#// Store order in temirary variable and pass to check_order function

#// If customer has regular order then order variable set to their regular

def randomizer(drinks, customers):

    order = None
    customer = None

    customer = random.choice(list(customers.keys()))

    if customer in customers:

        if customers[customer][regular_order]:
            order = customers[customer][regular_order]
            return customer, order
        else:
            order = random.choice(drinks)
            return customer, order
    else:
        return "Customer not found"


print(randomizer(drinks, customers))

def create_order(customer, order):

    #Creates a dictionary entry where the key is the order from randomize_order and the value is each item the player clicks.

    #If the item sequence doesn't match the recipe sequence, the order is a fail.

    pass












