

const products = [
  {
    productName: "Amul Taaza Milk",
    brand: "Amul",
    category: "Dairy & Bread",
    weight: "1 Litre",
    price: 54,
    mrp: 60,
    discount: "10%",
    stock: 120,
    description: "Fresh toned milk rich in calcium and protein."
  },
  {
    productName: "Maggi 2-Minute Noodles",
    brand: "Maggi",
    category: "Snacks",
    weight: "70g",
    price: 14,
    mrp: 15,
    discount: "5%",
    stock: 300,
    description: "Instant noodles with delicious masala taste."
  }
];

var inv = document.querySelector('.add-inventory');
let form = document.querySelector('form');

let editIndex = null;   


function renderproduct() {

  let sum = "";

  products.forEach(function (elem, index) {

    sum += `
        <div class="card">
            <h2>${elem.productName}</h2>
            <h3>${elem.brand}</h3>
            <h3>${elem.category}</h3>
            <h6>${elem.weight}</h6>

            <p>
              <span>${elem.price} rs</span> 
              <del>${elem.mrp} rs</del>
            </p>

            <h5>${elem.discount}</h5>
            <p>${elem.stock} stock</p>
            <p>${elem.description}</p>

            <div class="btn">
                <button onclick="editProduct(${index})">Edit</button>
                <button onclick="removeProduct(${index})">Remove</button>
            </div>
        </div>`;
  });

  inv.innerHTML = sum;
}



function removeProduct(index) {
  products.splice(index, 1);
  renderproduct();
}



function editProduct(index) {

  

  let input = document.querySelectorAll('input');

  input[0].value = products[index].productName;
  input[1].value = products[index].brand;
  input[2].value = products[index].category;
  input[3].value = products[index].weight;
  input[4].value = products[index].price;
  input[5].value = products[index].mrp;
  input[6].value = products[index].discount;
  input[7].value = products[index].stock;
  input[8].value = products[index].description;

  editIndex = index;   
}


form.addEventListener('submit', function (dets) {

  dets.preventDefault();

  var input = document.querySelectorAll('input');

  const newProduct = {
    productName: input[0].value,
    brand: input[1].value,
    category: input[2].value,
    weight: input[3].value,
    price: Number(input[4].value),
    mrp: Number(input[5].value),
    discount: input[6].value,
    stock: Number(input[7].value),
    description: input[8].value
  };

  if (editIndex === null) {
    products.push(newProduct);
  } else {
    // 
    products[editIndex] = newProduct;
    editIndex = null;
  }

  renderproduct();
  form.reset();
});


renderproduct();