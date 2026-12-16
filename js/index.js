


// select element of html
var productName= document.getElementById("productName"); //input of product name
var productPrice= document.getElementById("productPrice");
var productCategory= document.getElementById("productCategory");
var productDes= document.getElementById("productDes");
var productImage= document.getElementById("productImage");
var add= document.getElementById("add");
var Update = document.getElementById("Update");
var temp
var products = []
var regex ={
        productName:{
          value:  /^[A-Z][a-z0-9]{2,10}$/,
          isValid: false
        },
           productPrice:{ 
            value: /^[1-9][0-9]{3}|10000$/,
            isValid: false
           },
           productCategory:{
            value: /^(tv|device|screen|electronics)$/i,
            isValid: false
           }, //insesitive case
           productDes:{
           value: /^.{10}$/,
           isValid: false
        }, //ay 7aga 10 characters
        productImage:{
            value: /\.(png|jpg?g)$/i,
           isValid: false
        }
        }

if(localStorage.getItem("All Products") !=null){
    products= JSON.parse(localStorage.getItem("All Products"));
    displayProduct(products);
}


function addProduct(){

    var product = {
        id: products.length,
        name : productName.value,
        price : productPrice.value,
        category : productCategory.value,
        describtion : productDes.value,
        image : productImage.files[0]?.name
    }
     
    products.push(product);
    storeProduct();
     displayProduct(products);
     clearForm()

}
function displayProduct(list){
    var cartona = ""
    for(var i = 0; i<list.length ; i++){
        if(list[i] ==null){
            continue
        }
        cartona += `
        <tr>
      <th scope="row">${i+1}</th>
      <td><img src=" ${list[i].image ? `images/${list[i].image}` : 'images/Capture.PNG'}" class="w-5"></td>
      <td class"text-capitalize">${list[i].newName ? list[i].newName : list[i].name}</td>
      <td>${list[i].price}</td>
      <td>${list[i].category}</td>
      <td>${list[i].describtion}</td>
      <td>
        <button onclick="delteProduct(${i})" class="btn-solid theme-danger"><i class="fa-solid fa-trash"></i></button>
        <button onclick="fillForm(${list[i].id})" class="btn-solid theme-warning fg-white"><i class="fa-solid fa-pen-to-square"></i></button>
      </td>
    </tr>
        `
    }
    document.getElementById("tableid").innerHTML= cartona

}
function clearForm(){
    productName.value = '';
    productPrice.value = '';
    productCategory.value = '';
    productDes.value = '';

    productName.classList.remove("is-valid");
    productPrice.classList.remove("is-valid");
    productCategory.classList.remove("is-valid");
    productDes.classList.remove("is-valid");


}
function storeProduct(){
  localStorage.setItem("All Products",JSON.stringify(products))
}
function delteProduct(idParameter){
  
    for(var i = 0; i<products.length ;i++){
        if(products[i].id == idParameter){
             products[i] = null;
             products.splice(i , 1);
             displayProduct(products);
             storeProduct();
             break;
        }
    }





}
function fillForm(index){
    temp = index;
    productName.value=products[index].name;
    productDes.value=products[index].describtion;
    productPrice.value=products[index].price;
    productCategory.value=products[index].category;
    add.classList.add("d-none");
    Update.classList.replace("d-none" , "d-block")
}
function updateProduct(){
products[temp]?.name = productName.value;
products[temp]?.price = productPrice.value;    
products[temp]?.category = productCategory.value;   
products[temp]?.describtion = productDes.value;  
displayProduct(products); 
storeProduct(); 
clearForm();
add.classList.remove("d-none");
Update.classList.add("d-none");
}
function deleteAll(){
    products = []
    displayProduct(products)
    storeProduct()
}
function searchProduct(word){
    var value = word.toLowerCase().trim();     //عشان اشيل اي space
    var foundedProducts =[];
     for(var i =0 ; i<products.length ; i++){
        if(products[i]?.name.toLowerCase().includes(value)){
            products[i].newName = products[i].name.toLowerCase().replace(value, `<span class ="fg-danger">${value}</span>`)
            foundedProducts.push(products[i])
            
        }
     }
     displayProduct(foundedProducts);    
}

//VALIDATION

// function validateProductName(value){
//  var regex =/^[A-Z][a-z0-9]{2,10}$/
//  if(regex.test(value)){
//     productName.classList.add("is-valid");
//     productName.classList.remove("is-invalid");
//  }else{
//     productName.classList.add("is-invalid");
//  }

//  if(productName.value==""){
//     productName.classList.remove("is-invalid");
//     productName.classList.remove("is-valid");
//  }
// }


function validateProduct(element){
        
        if(regex[element.id].value.test(element.value)){
          element.classList.add("is-valid");
          element.classList.remove("is-invalid");
          element.nextElementSibling.classList.add("d-none")
          regex[element.id].isValid = true;
          }else{
          element.classList.add("is-invalid");
          element.nextElementSibling.classList.remove("d-none")
          regex[element.id].isValid = false;
        }
         if(element.value==""){
          element.classList.remove("is-invalid");
          element.classList.remove("is-valid");
          element.nextElementSibling.classList.add("d-none")
         }
         toggleBtn();
        
}

function toggleBtn(){
    if(regex.productName.isValid && regex.productCategory.isValid && regex.productDes.isValid && regex.productPrice.isValid && regex.productImage.isValid){ //if kol da by equal true 
       add.disabled = false
    }else{
       add.disabled = true 
    }
}











