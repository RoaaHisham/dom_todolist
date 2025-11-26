

/* document.querySelector("#red").onclick = function(){
    document.querySelector("#demo").style.color = "red";
}
document.querySelector("#blue").onclick = function(){
    document.querySelector("#demo").style.color = "blue";
}
document.querySelector("#green").onclick = function(){
    document.querySelector("#demo").style.color = "green";
} */

/* document.querySelectorAll("button").forEach(function(item){
    item.onclick =   function()
    {
        document.querySelector("#demo").style.color = item.dataset.color;
    }
}) */




document.querySelector("#myForm").addEventListener("submit", function (event) {
    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");
    if (works == "") {
        alert("Enter Value");
        event.preventDefault();
    }
    else {
        var myLi = document.createElement("li");
        myLi.innerHTML = works;
        result.appendChild(myLi);
        document.querySelector("#works").value = "";
        event.preventDefault();
    }
})







