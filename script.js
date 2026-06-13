let answer = document.getElementById("answer1");
let btn = document.getElementById("btn1");
let inputValue = document.getElementById("answer");

btn.addEventListener("click", function(){
let currentValue = answer.value.toLowerCase();
 if(currentValue === "m-pesa"){ 
    result1.textContent = "Correct!"; 
} else { 
    result1.textContent = "Incorrect!"; 
}
})

// Question 2
let answer2 = document.getElementById("answer2");
let btn2 = document.getElementById("btn2");
let result2 = document.getElementById("result2");

btn2.addEventListener("click", function () {
    let currentValue = answer2.value.toLowerCase();

    if (currentValue === "nairobi") {
        result2.textContent = "Correct!";
    } else {
        result2.textContent = "Incorrect. Try again!";
    }
});


