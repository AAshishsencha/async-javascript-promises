//  ========================================================  Example of 1 promise  ========================================================
let age = 10;

let pro = new Promise(function(res , rej)  {
if(age == 20){
    res("age is greater than 20"  )
}
rej("age is less than 20");
});

pro.then((ans) => {
    console.log("Promis is completed" , ans)
}) . catch((fail) => {
    console.log("promise is rejected" ,  fail)
})




//  ========================================================  Example of 2 promise  ========================================================

let val = true;

let pro2 = new Promise((resolve ,  reject) => {
    if(true){
        resolve("our promise is completed");
    }
    else{
        reject("our promise is rejected");

    }
});

pro2.then((fin) => {
    console.log("success part of promise and " , fin)
}).
catch((fa) => {
console.log("this is failed part of promise" , fa)
});




//  ========================================================  Example of 3 promise  ========================================================

let prom = new Promise((success) => {
    setTimeout(() => {
success("success of promise")
    } , 2000)
});

prom.then((a) => {
    console.log("promise completed" , a)
});



//  ========================================================  Example of 4  promise  ========================================================
let p = new Promise((correct , incorrect ) => {
 correct(10);

});

p.then((x) => {
    console.log("Number is = " ,x)
    return x*2;
}).then((y) => {
    console.log("Next number is = " , y);
    return y*3;
}).then((z) => {
    console.log("3 next number is = ",z);
}).catch((err) => {
    console.log("unable to find number" , err);
})




