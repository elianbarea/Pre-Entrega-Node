// guardamos los argumentos de la terminal en variables para su uso posterior
const method = process.argv[2];
const resource = process.argv[3];

//Funciones API

async function getProducts() {
    try{
const response = await fetch("https://fakestoreapi.com/products");
const data = await response.json();
console.log(data);
}
catch(error)
{console.log(error)}

}

async function getProductById(res) {
const productId = getProductId(res);
    try{
if(!Number.isNaN(Number(productId))){
const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
const data = await response.json();
console.log(data);}
else{console.log("luego de la / no hay un elemento tipo numero")}
    }
    catch(error)
    {console.log(error)}
    
}

async function addProduct() {
    try{
const title = process.argv[4];
const price = Number(process.argv[5]);
const category = process.argv[6];
const description = process.argv[7];
const image = process.argv[8];
if(!title || Number.isNaN(price) || !category || !description || !image){
    console.log("Faltan datos para agregar el producto");
    return;
}
const response = await fetch("https://fakestoreapi.com/products",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            price: price,
            description: description,
            category: category,
            image: image
        })
    });
const data = await response.json();
console.log(data);
    }
    catch(error)
    {console.log(error)}
}

async function deleteProduct(res) {
try{
const productId = getProductId(res);
if(productId && !Number.isNaN(Number(productId))){
const response = await fetch(`https://fakestoreapi.com/products/${productId}`, {
  method: 'DELETE'
})
const data = await response.json();
console.log(data);
}
else{console.log("luego de la / no hay un elemento tipo numero")}
  }
  catch(error)
  {console.log(error)}
}

//Validaciones de input terminal

switch (method) {
    case 'GET':
        if(resource.startsWith("products/"))
{
    getProductById(resource);
}
else if(resource === 'products')
{
getProducts();
}
        break;
    case 'POST':
        if( resource === 'products')
{
    addProduct();
}
        break;
    case 'DELETE':
        if(resource.startsWith("products/"))
{
    deleteProduct(resource);
}
        break;
    default:
        console.log("Metodo no soportado");
        break;
}

// HELPER para sacar el id del producto (reutilizar codigo)
function getProductId(res) {
    return res.split("/")[1];
}
