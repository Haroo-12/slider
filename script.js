let add = document.querySelector(".add")
let box = document.querySelector(".box")
let minus = document.querySelector(".minus")
let card = document.querySelector(".card img")
let arr = [
    {img : "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg"},
    {img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1z3WO2y5h7YkHljxIsvwuOxP21OE_8tnedA&s"},
    {img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmI73o_3Kq7bAYxUzNAxbY5KFgPfovGywKQIe21lfDsAOztYcgI1UF9Y7pqsM8VWQVD2E&usqp=CAU"},
    {img : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7hKRdP7QYopFBGIqiH3Q81eLqGW73w2cg3rEV-eEIL4CQmYOgQHgYekG2Pt08emtJCbc&usqp=CAU"}
]
let index = 0
let store  = '';
add.addEventListener("click",function(){
if(arr.length>index){
let images = arr.slice(0,index+=1)
images.forEach(function(e){
    store += `
        <div class="card">
<img src="${e.img}" alt="">
        </div>
    `
    box.innerHTML = store
})
}
else{
    alert("wrong")

}


})
minus.addEventListener("click" ,function(){
   if(index>0){
let images = arr.slice(0,index-=1)
images.forEach(function(e){
    store += `
        <div class="card">
<img src="${e.img}" alt="">
        </div>
    `
    box.innerHTML = store
    box.innerHTML = store
})

   }
   else{
    alert("wrong")
}

})