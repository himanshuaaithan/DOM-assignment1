let rightbtn = document.querySelector(".right")
let leftbtn = document.querySelector(".left")
let h1 = document.querySelector("h1")

let counnt = 0;

rightbtn.addEventListener("click", function () {
    counnt++
    h1.innerText = counnt
})

leftbtn.addEventListener("click", function () {
    if (counnt > 0) {
        counnt--
        h1.innerText = counnt
    }
})