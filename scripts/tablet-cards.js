class Tablet {
    constructor(image, alt, title, content, id) {
        this.image = image;
        this.alt = alt;
        this.title = title;
        this.content = content;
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

function createTabletCards(jsonData) {
    const cardsData = jsonData.cards;
    const tabletCards = [];
  
    let id = 5;
    cardsData.forEach(card => {
        const { image, title, content } = card;
        const tabletCard = new Tablet(image, "drawing tablet image", title, content, id);
        tabletCards.push(tabletCard);
        id++;
    });
  
    return tabletCards;
}

fetchJSONData('/scripts/tablet-cards.json')
	.then(jsonData => {
        const tabletCards = createTabletCards(jsonData);

        tabletCards.forEach(card => {
            const cardHTML = `
                <li>
                    <div class = "card">
                        <div class = "imgContainer"><img src="images/${card.image}" alt="${card.alt}"></div>
                        <div class="description">
                            <p class = "myTitle">${card.title}</p>
                            <p class = "content">The best pen tablet comes with some excellent accessories</p>
                            <button class="modal-btn" id="modal${card.id}-btn" data-modal="modal${card.id}">See more</button>
                        </div>
                    </div>
                </li>
            `;

            $('#cardBox').append(cardHTML);
        })
        console.log(tabletCards)

	});