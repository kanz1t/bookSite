
const cardBlock= document.querySelector(".books-list")
const btnLoadCard = document.querySelector(".buttonLoadBook")
let startIndex  = 0;
let currentCategory = "Architecture";

async function downloadCard (index, category) {
    if (category) {
        currentCategory = category;
        startIndex = 0;
        cardBlock.innerHTML = "";
}
    try{ 
        const bookResponse = await fetch(`https://www.googleapis.com/books/v1/volumes?q="subject:${currentCategory}"&key=AIzaSyC-DYFCO_fkGyJWzeGeM1KQuhaVipJesh0&printType=books&startIndex=${startIndex}&maxResults=6&langRestrict=ru`
        )
        const book = await bookResponse.json()

        if (!book.items) {
            cardBlock.innerHTML = `<p>Книг по категории "${currentCategory}" не найдено</p>`
            return
        }

        book.items.forEach(item => {
            const card = document.createElement("div")
            card.classList="card"
            card.innerHTML = `
            <img src="${item.volumeInfo.imageLinks?item.volumeInfo.imageLinks.thumbnail:"https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg"}" class="bookImg">
            <div class="info-book"> 
                <autor class="autor">${item.volumeInfo.authors}</autor>
                <span class="titleBook">${item.volumeInfo.title}</span>

            <div>
                <span class="stars">☆</span><span class="stars">☆</span><span class="stars">☆</span>
            <span class="reviews">252 review</span>
            </div>
                <span class="description_book">${item.volumeInfo.description}</span>
                <span class="price">$${item.saleInfo.listPrice ?item.saleInfo.retailPrice.amount:'not_sale' }</span>
                <button class="button" data-bookId="${item.id}">buy now</button>
            </div> 
            `
            cardBlock.appendChild(card)
})
    }catch(e){
        console.log(e.message)
    }
} 

downloadCard(startIndex)


btnLoadCard.addEventListener('click', ()=>{
    startIndex += 6
    downloadCard(startIndex)
})


//listCategory
const liListCategory= document.querySelector(".liListCategory")
const liList = liListCategory.querySelectorAll("li")
console.log(liList)

liList.forEach(item => {
    item.addEventListener('click', function() {
      downloadCard(0, this.textContent)
    });
  });
