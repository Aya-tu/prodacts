
let main = document.querySelector("main");
let categorySection = document.querySelector(".all-category");
let getCategorys = new XMLHttpRequest();

getCategorys.open("GET", "https://dummyjson.com/products/categories",true);
getCategorys.send();
getCategorys.onload=()=>{
    if(getCategorys.readyState==4 && getCategorys.status==200){
        
        category = JSON.parse(getCategorys.responseText)
        category.forEach((category)=>{
        categorySection.innerHTML+=`
        <span onclick="getdata('${category.url}')">${category.name}</span>
        `
        })
    }
}




function getdata(URL){
    main.innerHTML="";
    let r = new XMLHttpRequest();
r.open("GET",URL,true);
r.send();
r.onload = ()=>{
    if (r.readyState==4 && r.status==200){
        let data = JSON.parse(r.responseText);
        let products = data.products;
        products.forEach((product)=>{

            main.innerHTML+=`
            <div class="card">
            <img src="${product.thumbnail}">
            <h3>${product.title}</h3>
            <p class="des">${product.description}</p>
            <p>Price:<span>${product.price}$</span></p>
            <button onclick="addtocart('${product.title}')"><i class="fa-solid fa-cart-shopping"></i>add to cart</button>
            
            </div>
            `
        })

    }
}
}

getdata("https://dummyjson.com/products")

let search = document.querySelector("input");
    search.addEventListener("input",()=>{
    let value = search.value;
    let link = `https://dummyjson.com/products/search?q=${value}`
    getdata(link)
})


function addtocart(add){
    alert(`${add}added to cart`)
}