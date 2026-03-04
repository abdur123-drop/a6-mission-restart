
let spnr = document.getElementById('spninner')
let spnrPro = document.getElementById('spninnerPro')
let mainn = document.getElementById('main-product')
let contentContainer = document.getElementById('category-item')


// 
document.addEventListener('click', function(e){

    const addButton = e.target.closest('.add-btn');
    if(!addButton) return;

    const inc = document.getElementById('increase')
    const inInc = document.getElementById('in-increase')
    const priceCart = document.getElementById('priceCart')
    const toaster = document.getElementById('toaster')

    // toast
    toaster.classList.remove('hidden')
    setTimeout(() => {
        toaster.classList.add('hidden')
    }, 3000);

    // count increase
    inc.innerText = Number(inc.innerText) + 1
    inInc.innerText = Number(inInc.innerText) + 1

    // price calculation
    const card = addButton.closest('.bg-gray-200')
    const priceText = card.querySelector('h4').innerText.replace('$','')
    const priceNumber = Number(priceText)

    priceCart.innerText = Number(priceCart.innerText) + priceNumber
})



// spinner for load
function spnrs(active){
    if(active === true){
        spnr.classList.remove('hidden')
        mainn.classList.add('hidden')
    }
    else{
        mainn.classList.remove('hidden')
        spnr.classList.add('hidden')
    }
}

function spnrProduct(active){
    if(active === true){
        spnrPro.classList.remove('hidden')
        contentContainer.classList.add('hidden')
    }
    else{
        contentContainer.classList.remove('hidden')
        spnrPro.classList.add('hidden')
    }
}



// all card in the main Section
function alldata(){
    spnrs(true)
    fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
        spnrs(false)
        const da = [...data].sort((a, b) => b.rating.rate - a.rating.rate)
        const slc = da.slice(0, 3)
        const container = document.getElementById('main-product')
        slc.forEach(x => {
            const div = document.createElement('div')
            div.innerHTML = `<div class="bg-gray-200 px-4 py-2 rounded-xl h-full flex flex-col">
                    <div class="flex justify-center mb-3 hover:scale-105 duration-300 cursor-pointer">
                        <img class="h-60 cover " src="${x.image}" alt="">
                    </div>
                        <div class="flex flex-col justify-between flex-grow">
                                <div class="flex justify-between items-center mb-4">
                                    <p class="bg-blue-200 text-xs px-2 rounded-md text-blue-600 font-semibold">${x.category.toUpperCase()}</p>
                                    <div class="flex gap-1 items-center">
                                        <img class="w-3" src="./Assets/headphones_4242674.png" alt="">
                                        <p>${x.rating.rate}(${x.rating.count})</p>
                                    </div>
                                </div>
                                <p class="font-medium mb-2 text-xl">${x.title}</p>
                                <div class="mt-auto">
                                <h4 class="font-bold mb-4 text-xl">$${x.price}</h4>
                                <div class="flex gap-2">
                                <button class="details-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-regular fa-eye"></i>Details</button>
                                <button class="add-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-solid fa-cart-shopping"></i>Add</button>
                                </div>
                                </div>
                    </div>
                </div>`
            container.appendChild(div)
            const detailsBtn = div.querySelector('.details-btn');

    detailsBtn.addEventListener('click', function(){
        const modalPro = document.getElementById('modal-box')
    modalPro.innerHTML = "";
    const modalDetails = document.getElementById('modalDetails')
    modalDetails.showModal()
    let div = document.createElement('div')
    div.className = "bg-gray-200 p-4 rounded-xl"
    div.innerHTML = `
    <h3 class="text-xl font-semibold">${x.title}</h3>
    <p class="text-xs px-2 py-1 bg-blue-300 text-white inline-block">Description</p>
    <p class="text-xs bg-blue-100 p-2 mb-2">${x.description}</p>
    <div class="flex justify-between items-center">
        <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
        <p><i class="fa-solid fa-star mr-1 text-orange-500"></i>${x.rating.rate}</p>
    </div>
    <div class="flex gap-4 items-center my-4">
    <button class="btn bg-blue-600 text-white rounded-md">Buy Now</button>
    <button class="add-btn btn bg-blue-600 text-white rounded-md">Add to Cart</button>
    </div>
    `
    modalPro.appendChild(div)
    
    
    })
        })

    })
}

alldata()


// Present year shows in the footer Section
const yearDetected = document.getElementById('year-footer');
const activeYear = new Date()
yearDetected.innerText = activeYear.getFullYear()


function classOff(){
    const findd = document.querySelector('.active')
    findd?.classList?.remove('active')
}
// Nav home and Nav Products
const fndAll = document.querySelectorAll('.select-btn')
for(let singlebtn of fndAll){
    singlebtn.addEventListener('click', function(event){
        classOff()
        const dfn = event.target;
        dfn.classList.add('active')
        // content
        const home = document.getElementById('nav-home')
        const products = document.getElementById('nav-products')
        const cntnt = dfn.innerText;
        if(cntnt === 'Products'){
            products.classList.remove('hidden')
            home.classList.add('hidden')
        }
        else{
            home.classList.remove('hidden')
            products.classList.add('hidden')
        }
    })
}




// add to btn and increase




// categories
const allCategories =document.getElementById('categories')




function allctgrs(){
    fetch('https://fakestoreapi.com/products/categories')
    .then(res=> res.json())
    .then(data=>{
        data.forEach(x=>{
            const upperX = x.slice(0,1).toUpperCase() + x.slice(1, x.length)
            let div = document.createElement('div')
            let btn = document.createElement('button')
            // div.innerHTML = `<button class="btn rounded-2xl category-btn">${upperX}</button>`
            // allCategories.appendChild(div)
            btn.className = "btn rounded-xl"
            btn.innerText = upperX
            div.appendChild(btn)
            allCategories.appendChild(div)

            // single category
            btn.addEventListener('click', function(){
                contentContainer.innerHTML = ""
                spnrProduct(true)
                fetch(`https://fakestoreapi.com/products/category/${x}`)
                .then(res=> res.json())
                .then(data=> {
                    
                    for(let x of data){
                        const div = document.createElement('div')
                    div.innerHTML = `<div class="bg-gray-200 px-4 py-2 rounded-xl h-full flex flex-col">
                    <div class="flex justify-center mb-3 hover:scale-105 duration-300 cursor-pointer">
                        <img class="h-40 cover " src="${x.image}" alt="">
                    </div>
                        <div class="flex flex-col justify-between flex-grow">
                                <div class="flex justify-between items-center mb-4">
                                    <p class="bg-blue-200 text-xs px-2 rounded-md text-blue-600 font-semibold">${x.category.toUpperCase()}</p>
                                    <div class="flex gap-1 items-center">
                                        <img class="w-3" src="./Assets/headphones_4242674.png" alt="">
                                        <p>${x.rating.rate}(${x.rating.count})</p>
                                    </div>
                                </div>
                                <p class="font-medium mb-2 text-base">${x.title.length >=44 ? x.title.slice(0, 43)+' '+'...': x.title}</p>
                                <div class="mt-auto">
                                <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
                                <div class="flex gap-2">
                                <button class="details-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-regular fa-eye"></i>Details</button>
                                <button class="add-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-solid fa-cart-shopping"></i>Add</button>
                                </div>
                                </div>
                    </div>
                </div>`
                contentContainer.appendChild(div)
                const detailsBtn = div.querySelector('.details-btn');

    detailsBtn.addEventListener('click', function(){
        const modalPro = document.getElementById('modal-box')
    modalPro.innerHTML = "";
    const modalDetails = document.getElementById('modalDetails')
    modalDetails.showModal()
    let div = document.createElement('div')
    div.className = "bg-gray-200 p-4 rounded-xl"
    div.innerHTML = `
    <h3 class="text-xl font-semibold">${x.title}</h3>
    <p class="text-xs px-2 py-1 bg-blue-300 text-white inline-block">Description</p>
    <p class="text-xs bg-blue-100 p-2 mb-2">${x.description}</p>
    <div class="flex justify-between items-center">
        <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
        <p><i class="fa-solid fa-star mr-1 text-orange-500"></i>${x.rating.rate}</p>
    </div>
    <div class="flex gap-4 items-center my-4">
    <button class="btn bg-blue-600 text-white rounded-md">Buy Now</button>
    <button class="add-btn btn bg-blue-600 text-white rounded-md">Add to Cart</button>
    </div>
    `
    modalPro.appendChild(div)
    
    
    })
                    
                    }
                    
                    spnrProduct(false)
                    
                    
                })
            })

            

        })
    })
}
// all button
            document.getElementById('allItems').addEventListener('click', function(){
                contentContainer.innerHTML = "";
                spnrProduct(true)
                 fetch('https://fakestoreapi.com/products')
                .then(res=> res.json())
                .then(data=>{
                    
                    data.forEach(x=>{
                        const div = document.createElement('div')
                    div.innerHTML = `<div class="bg-gray-200 px-4 py-2 rounded-xl h-full flex flex-col">
                    <div class="flex justify-center mb-3 hover:scale-105 duration-300 cursor-pointer">
                        <img class="h-40 cover " src="${x.image}" alt="">
                    </div>
                        <div class="flex flex-col justify-between flex-grow">
                                <div class="flex justify-between items-center mb-4">
                                    <p class="bg-blue-200 text-xs px-2 rounded-md text-blue-600 font-semibold">${x.category.toUpperCase()}</p>
                                    <div class="flex gap-1 items-center">
                                        <img class="w-3" src="./Assets/headphones_4242674.png" alt="">
                                        <p>${x.rating.rate}(${x.rating.count})</p>
                                    </div>
                                </div>
                                <p class="font-medium mb-2 text-base">${x.title.length >=44 ? x.title.slice(0, 43)+' '+'...': x.title}</p>
                                <div class="mt-auto">
                                <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
                                <div class="flex gap-2">
                                <button class="details-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-regular fa-eye"></i>Details</button>
                                <button class="add-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-solid fa-cart-shopping"></i>Add</button>
                                </div>
                                </div>
                    </div>
                </div>`
                    contentContainer.appendChild(div)
                    // add
    
                    // details
                    const detailsBtn = div.querySelector('.details-btn');

    detailsBtn.addEventListener('click', function(){
        const modalPro = document.getElementById('modal-box')
    modalPro.innerHTML = "";
    const modalDetails = document.getElementById('modalDetails')
    modalDetails.showModal()
    let div = document.createElement('div')
    div.className = "bg-gray-200 p-4 rounded-xl"
    div.innerHTML = `
    <h3 class="text-xl font-semibold">${x.title}</h3>
    <p class="text-xs px-2 py-1 bg-blue-300 text-white inline-block">Description</p>
    <p class="text-xs bg-blue-100 p-2 mb-2">${x.description}</p>
    <div class="flex justify-between items-center">
        <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
        <p><i class="fa-solid fa-star mr-1 text-orange-500"></i>${x.rating.rate}</p>
    </div>
    <div class="flex gap-4 items-center my-4">
    <button class="btn bg-blue-600 text-white rounded-md">Buy Now</button>
    <button class="add-btn btn bg-blue-600 text-white rounded-md">Add to Cart</button>
    </div>
    `
    modalPro.appendChild(div)
    
    
    })
    
                    })
spnrProduct(false)
                })
            })

        function defaultProduct(){
            spnrProduct(true)
            fetch('https://fakestoreapi.com/products')
                .then(res=> res.json())
                .then(data=>{
                    
                    data.forEach(x=>{
                        const div = document.createElement('div')
                    div.innerHTML = `<div class="bg-gray-200 px-4 py-2 rounded-xl h-full flex flex-col">
                    <div class="flex justify-center mb-3 hover:scale-105 duration-300 cursor-pointer">
                        <img class="h-40 cover " src="${x.image}" alt="">
                    </div>
                        <div class="flex flex-col justify-between flex-grow">
                                <div class="flex justify-between items-center mb-4">
                                    <p class="bg-blue-200 text-xs px-2 rounded-md text-blue-600 font-semibold">${x.category.toUpperCase()}</p>
                                    <div class="flex gap-1 items-center">
                                        <img class="w-3" src="./Assets/headphones_4242674.png" alt="">
                                        <p>${x.rating.rate}(${x.rating.count})</p>
                                    </div>
                                </div>
                                <p class="font-medium mb-2 text-base">${x.title.length >=44 ? x.title.slice(0, 43)+' '+'...': x.title}</p>
                                <div class="mt-auto">
                                <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
                                <div class="flex gap-2">
                                <button class="details-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-regular fa-eye"></i>Details</button>
                                <button class="add-btn btn bg-linear-to-r from-cyan-600 to-blue-700 text-white flex-1 hover:scale-105 transition-all duration-300"><i class="fa-solid fa-cart-shopping"></i>Add</button>
                                </div>
                                </div>
                    </div>
                </div>`
                    contentContainer.appendChild(div)

                    const detailsBtn = div.querySelector('.details-btn');

    detailsBtn.addEventListener('click', function(){
        const modalPro = document.getElementById('modal-box')
    modalPro.innerHTML = "";
    const modalDetails = document.getElementById('modalDetails')
    modalDetails.showModal()
    let div = document.createElement('div')
    div.className = "bg-gray-200 p-4 rounded-xl"
    div.innerHTML = `
    <h3 class="text-xl font-semibold">${x.title}</h3>
    <p class="text-xs px-2 py-1 bg-blue-300 text-white inline-block">Description</p>
    <p class="text-xs bg-blue-100 p-2 mb-2">${x.description}</p>
    <div class="flex justify-between items-center">
        <div class="flex gap-1">$<h4 class="font-bold mb-4 text-lg">${x.price}</h4></div>
        <p><i class="fa-solid fa-star mr-1 text-orange-500"></i>${x.rating.rate}</p>
    </div>
    <div class="flex gap-4 items-center my-4">
    <button class="btn bg-blue-600 text-white rounded-md">Buy Now</button>
    <button class="add-btn btn bg-blue-600 text-white rounded-md">Add to Cart</button>
    </div>
    `
    modalPro.appendChild(div)
    
    
    
    })
    
    
                    }
                )
               
spnrProduct(false)

                })
        }


defaultProduct()
allctgrs()









// scroll animation
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  if (window.scrollY > 0) {
    navbar.classList.add("fixed", "top-0", "left-0", "shadow-md");
  } else {
    navbar.classList.remove("fixed", "top-0", "left-0", "shadow-md");
  }
});