const products = [
    {
        name : "Lorem ipsum",
        image : "./image1.svg",
        description : "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et aliqu."
         },   
         {
             name : "Duis Convallis",
             image : "./assets/image2.svg",
        description : "Duis convallis convallis tellus id interdum velit laoreet id donec. In fermentum posuere urna nec tincidunt praesen."
        },
        {
            name : "Egestas Tellus",
            image : "./assets/image3.svg" ,
        description : "Egestas tellus rutrum tellus pellentesque eu tincidunt tortor aliquam. Lacus vel facilisis volutpat est velit."

        },
        {
            name : "Quam Elementu",
            image : "./assets/image4.svg", 
        description : "Quam elementum pulvinar etiam non quam. Nam libero justo laoreet sit amet cursus sit. Purus  massa feugiat nis."
            },
            {
                name : "Vestibulum Mattis",
                image : "./assets/image5.svg", 
        description : "Vestibulum mattis ullamcorper velit sed. Ut tristique et egestas quis ipsum suspendisse ultrices gravida."
        },
        {
            name : "Pharetra Convallis",
            image : "./assets/image6.svg" ,
        description : "Pharetra convallis posuere morbi leo urna molestie at. Sagittis orci a scelerisque purus semper eget dui."
        },
    
]

const productList = document.getElementById("card-list");
products.forEach(product =>{
    const card  = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.description}</p>
  `;
  productList.appendChild(card);
});