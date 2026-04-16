class TabletCard {
    constructor(image, alt, title, id) {
        this.image = image;
        this.alt = alt;
        this.title = title;
        this.id = id;
    }
}

function fetchJSONData(url) 
{
	return fetch(url)
	  .then(response => response.json())
	  .catch(error => {
		console.error('Error fetching JSON data:', error);
	  });
}

function createDrawingCards(jsonData) {
    const cardsData = jsonData.cards;
    const drawingCards = [];
  
    let id = 1;
    cardsData.forEach(card => {
        const { image, alt, title } = card;
        const drawingCard = new TabletCard(image, alt, title, id);
        drawingCards.push(drawingCard);
        id++;
    });
  
    return drawingCards;
}

fetchJSONData('/scripts/drawing-cards.json')
	.then(jsonData => {
        const drawingCards = createDrawingCards(jsonData);

        drawingCards.forEach(card => {
            const cardHTML = `
                <div class="card">
                    <div class="imgContainer">
                        <img src="./images/${card.image}" alt="${card.alt}">
                    </div>
                    <p class="myTitle modal-btn" id="modal${card.id}-btn" data-modal="modal${card.id}">${card.title}</p>
                </div>
            `;

            $('#cards').append(cardHTML);
        })
        console.log(drawingCards)

	});