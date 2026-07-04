// var x = 5;

// function dd (){
//     var x = 10;
//     console.log(x);

// }
// var rr = 89

// console.log(x)



// function ww  (){
//     var a = 5
//     debugger;
//     console.log("hello")
//     return ww
// }
// let abc = ww()
// console.log(abc)


// var a = 10
// function x() {
//     console.log(a)
//     var a = 20
// }
// x()


// console.log(sayhi)


// var aa ="abhishek"
// function sayhi(){
//     console.log("hello")
// }

// console.log(aa)

// const c = 20;
// function x (){
//     const c = 30
//     console.log(c)
// }
// x()
// console.log(c)

// let x = 20
// {
//     let x = 30
//     {
//         let x = 40
//     }
    
// } 
//         console.log(x)

// function x (){
//     var we = 100
//     function y (){
//         var w = 20
//         console.log(w)
//     }
//     return y
// }
// var z = x()
// console.log(z)
// z()



// function bankAccount(){
//     let balance = 1000

//     return function(){
//         balance +=100
//         console.log(balance)
//     }
// }

// const bankBalance = bankAccount()
// bankBalance()
// bankBalance()


// function counter(){
//     let initialCounter = 0
//     return function(){
//         initialCounter += 1
//         console.log(initialCounter)

//     }
// }
// counterA = counter()
// counterA()
// counterA()
// counterA()
// counterA()


// function counter(start,step){
//     let initialCounter =start
//     return function(){
//         initialCounter += step
//         console.log(initialCounter)

//     }
// }
// const counterA = counter(10,5)
// counterA()
// counterA()
// counterA()
// counterA()

// function createBankAccount(initialBalance){
//     let balance = initialBalance
//     function y(depositMoney){
//         let newMOney = initialBalance +  depositMoney
//         console.log(newMOney)
//     } 
//     let balance2 = initialBalance;
//     function x(ooh){
//         let newMOney2 = initialBalance -  ooh
//         console.log(newMOney2)
//     }return {x , y}
// }
//  const acc = createBankAccount(1000)
//  acc.y(200)

//  acc.y(200)


// function x (){
//     var c = 200
//     function y (){
//         var b = 100
    
//         function z(a){
//             console.log(a,b,c)
//         }
//         return z 
//     }
//     return y
// }
// var rr = x()()
// rr(10)

// function add(a, b) {
//     var x = a + b;
//     return x
// }

// var result = add(2, 3);
// console.log(result);


// let a = "string"
// a = a+ 1
// console.log(typeof a)
// const a1 ={

//     friend :"tillu",
//     section :"b"
// }
// a1.friend= "abhishek"

// console.log(a1);


// let a =  6
// console.log(a **= 3)


// let a = null
// let b = undefined
// const aa= console.log( a !== b)
// console.log(typeof aa)



// var a = (undefined + 1);
// console.log( a)
// console.log(typeof a)


// let a = 10 
// let b = 4 
// console.log(a>=b && a==10)
// console.log(a>=b || a==b);


// let a = 5 
// a &&= 10
// console.log(a)

// let s = 0;

// if (s) {
//     console.log("True");
// } else {
//     console.log("False");
// }
// let a = "0";

// if (a == false) {
//     console.log("Yes");
// } else {
//     console.log("No");
// }

// let a = null;

// if (a == undefined) {
//     console.log("Equal");
// } else {
//     console.log("Not Equal");
// }


// console.log(0 == false);
// console.log([] == false);
// console.log("" == false);
// console.log([]== "")

// let a =  prompt("Hey whats your Age ?")
// a = Number.parseInt(a)
// if(a<=0){
//     alert("Invalid Age ")
// }
// else if(a>0 && a<18){
//     alert("You are not ELigible to Drive yet")
// }
// else{
//     alert("Yor are Eligible to Drive")
// }


let num = prompt("Enter the Number")
num = Number.parseInt(num)

if (num === 0){
    alert("Zero")
}
else if(isNaN(num)){
    alert("Please Enter a valid Number")
}
else if(num > 0){
    alert("Number is Positive")
}
else {
    alert("Number is Negative")
}
