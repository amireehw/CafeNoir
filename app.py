from flask import Flask, request, render_template
import json



app = Flask(__name__)



#def check_order():

    #createdorder = json.loads(completedorder)

    #// Function triggered when checkmark is clicked. 

    #// Grabs order from randomize_order function and finds it in dictionary or database.
    #// Checks if order sequence matches recipe in dictionary. 

    #pass

@app.route('/')
def play():
    return render_template('index.html')

@app.route('/cafe.html')
def cafe():
    return render_template('cafe.html')

@app.route('/kitchen.html')
def kitchen():
    return render_template('kitchen.html')


    