// 1- customMap
function customMap(arr ,fun){
    let newArr = [];

    for(let i =0 ; i < arr.length  ; i++){
        let currentNumber = arr[i]
        let newNumber = fun(currentNumber)
        newArr.push(newNumber)
    }
    return newArr
}

const myNumber =[10,20,30,40,50]

let result = customMap(myNumber , (num)=> num + 5)
console.log(result);
// //////////////////////////////////////////////////////

// 2- customFilter

function customFilter(arr ,conditionFun){
    let newArr = [];
    
    for(i=0 ; i < arr.length ; i++){
        let currentItem = arr[i]
        let isPassed = conditionFun(currentItem)
        if(isPassed === true){
            newArr.push(currentItem)
        }
    }
    return newArr
}

const User = [{name:"Ahmed" , age: 26} , {name :"Sara" , age : 15}]

let adultsOnly = customFilter(User, (user)=> user.age >= 18)
console.log(adultsOnly);
// /////////////////////////////////////////////////////////////////////
//  3- customReduce

function customReduce (arr , ReduceFun){
    let accumulator = arr[0];
    for (let i = 1; i < arr.length; i++) {
        let currentItem = arr[i];
        accumulator = ReduceFun(accumulator, currentItem);
    }
    return accumulator;
}

const total = customReduce([1, 2, 3 , 5], (acc , current)=>  acc + current)
console.log(total);
// //////////////////////////////////////////////////////////////////////////


// 4-groupBy

function groupBy(arr , property){
    let result ={}
    for (const currentItem of arr) {
        let key = currentItem[property]
        if(!result[key]) result[key] = []
        result[key].push(currentItem)
    }
    return result
}

const users = [
    { name: "Ahmed", role: "admin" },
    { name: "Sara", role: "user" },
    { name: "Ali", role: "admin" },
    { name: "Mona", role: "user" }
];

const groupedUsers = groupBy(users, "role");

console.log(groupedUsers);
// ////////////////////////////////////////////////////////////
// 5- deepClone 

function deepClone(value) {
    if(value === null || typeof value !== 'object'){
        return value
    }

    if(Array.isArray(value)){
        let arrCopy = []
        for(let i = 0 ; i < value.length ; i++){
            arrCopy[i] = deepClone(value[i])
        }
        return value
    }

    let object = {}
    for(let key in value){
        if(value.hasOwnProperty(key)){
            object[key] = deepClone(value[key])
        }
    }
    return object
}
const original = {
    name: "Ahmed",
    skills: ["HTML", "CSS"], 
    address: { 
        city: "Cairo"
    }
};

const copy = deepClone(original);
copy.name = "Omar";
copy.skills.push("JS");
copy.address.city = "Alex";

console.log("Copy Object:", copy); 

console.log("Object Original:", original);
// ///////////////////////////////////////////////////////////
// 6- once 

function once(fun){
    let isCalled = false
    let result

    return function(...args){
        if(isCalled === false){
            isCalled = true
            result = fun(...args)
            isCalled = true
            return result
        } else{ 
            console.log("No try ");
        }
        return result
        }
}

function fun (){
    console.log(" Done  Success");
}

const init = once(fun)
init()
init()
init()
// //////////////////////////////////////////////////////////
// 7- memoize
function memoize(memo){
    let cache = {}
    return function(...args){
        if(cache[args] !== undefined){
            return cache[args]
        } 

        let result= memo(...args)
        cache[args] = result
        return result
    }
}

const fib = memoize((n)=> n <= 1 ? n : fib(n - 1) + fib(n - 2))

console.log(" one time only: ");
console.log(fib(30)); 

console.log(" tow time only:");
console.log(fib(30));
// ///////////////////////////////////////////////////////////////////////

// 8- compose
function compose (...composers){
    return function(initialValue){
        let result = initialValue;

        for(let i = composers.length - 1 ; i >= 0 ; i--){
            result = composers[i](result)
        }
        return result
    }
}

const fn1 =(x)=> x * 2
const fn2 =(x)=> x + 5
const fn3 =(x)=> x - 1

const myPipeline = compose(fn1 , fn2 , fn3)
console.log(myPipeline(10));
///////////////////////////////////////////////////////////////////////

//  9- flattenArray
function flattenArray(arr){
    let newArr = []
    for(let i = 0 ; i < arr.length ; i++){
        let currentItem = arr[i]

        if(Array.isArray(currentItem)){
            let flattenedInner = flattenArray(currentItem)

            newArr.push(...flattenedInner);
        } else{
            newArr.push(currentItem)
        }
    }
    return newArr
}

const nestedArray = [1, [2, [3, [4]]]];

const flatArray = flattenArray(nestedArray);

console.log(flatArray);
// ////////////////////////////////////////////////////////////////

// 10- createCounter
function createCounter(Value){
    let counter = Value;
    
    return ()=> counter++
}

const counter = createCounter(10)
console.log(counter());
console.log(counter());
console.log(counter());

const anotherCounter = createCounter(100)
console.log(anotherCounter());
console.log(anotherCounter());
console.log(anotherCounter());
// ////////////////////////////////////////////////////////////////////

// 11-createSecretHolder

function createSecretHolder(secretValue){
    let secret = secretValue

    return {
        getSecret: () => secret,
        setSecret: (newSecret) => secret = newSecret
    }
}

const mySecret = createSecretHolder("123");

console.log(mySecret.getSecret());

mySecret.setSecret("456");

console.log(mySecret.getSecret())
// ///////////////////////////////////////////////////////////////////

//  12- pipeAsync

function pipeAsync(...Fns){
    return async function(args){
        let result = args

        for(let i = 0 ; i < Fns.length ; i++){
            result = await Fns[i](result)
        }
        return result
    }
}

const fnu1 = async (x) => x * 2;
const fnu2 = async (x) => x + 5;
const fnu3 = async (x) => x - 1;

const pipeline = pipeAsync(fnu1, fnu2, fnu3);

pipeline(10).then(finalResult => {
    console.log(" End Result: ", finalResult); 
});
// //////////////////////////////////////////////////////////////////////////

//  13- Weird JavaScript
// (this)
const Users = {
    name :"Ahmed",
    printName: function(){
        console.log(this.name);
    }
}
Users.printName()
const standaloneFunction = Users.printName;
standaloneFunction()

// (Hoisting)
seyHello()
function seyHello(){
    console.log("Hello");
}

console.log(name);
var name = "Ahmed"

// (Closures in loops)
for(var i = 0 ; i < 3 ; i++){
    setTimeout(function(){
        console.log(i);
    } , 1000)
}

for(var j = 0 ; j < 3 ; j++){
    setTimeout(function(){
        console.log(j);
    } , 1000)
}

// (bind / call / apply)

const person1 = { name: "Ali" };
const person2 = { name: "Omar" };

function greet(greeting, punctuation) {
    console.log(greeting + ", " + this.name + punctuation);
}

greet.call(person1, "Hello", "!"); 

greet.apply(person2, ["Hi", "."]); 

const boundFunction = greet.bind(person1, "Welcome", "!!!");
boundFunction();
// //////////////////////////////////////////////////////////////////////

// 14- Event Emitter
function createEventEmitter() {
    let events = {};

    return {
        on: function(eventName, callback) {
            if (!events[eventName]) {
                events[eventName] = [];
            }
            events[eventName].push(callback);
        },

        emit: function(eventName, data) {
            if (events[eventName]) {
                for (let i = 0; i < events[eventName].length; i++) {
                    events[eventName][i](data);
                }
            }
        }
    };
}


const eventEmitter = createEventEmitter();

eventEmitter.on("login", function(data) {
    console.log("Notified of login event 1:", data);
});

eventEmitter.on("logout", function(data) {
    console.log("Notified of logout event 2:", data);
});

eventEmitter.emit("login", { username: "Ahmed", time: "10:00 AM" });
eventEmitter.emit("logout", { username: "Omar", time: "10:00 AM" });



