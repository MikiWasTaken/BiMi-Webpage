// Define the CourseCard class
class CourseCard {
	constructor(image, title, description, link, lessons) {
	  this.image = image;
	  this.title = title;
	  this.description = description;
	  this.link = link;
	  this.lessons = lessons;
	}
	}
	

// Function to fetch JSON data from a file
function fetchJSONData(url) {
	return fetch(url)
	  .then(response => response.json())
	  .catch(error => {
		console.error('Error fetching JSON data:', error);
	  });
  }
  
  // Function to set a cookie
  function setCookie(name, value, days) {
	const expires = new Date();
	expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
	document.cookie = name + '=' + value + ';expires=' + expires.toUTCString() + ';path=/';
  }
  
  // Function to get a cookie value
  function getCookie(name) {
	const cookies = document.cookie.split(';');
	for (let i = 0; i < cookies.length; i++) {
	  const cookie = cookies[i].trim();
	  if (cookie.startsWith(name + '=')) {
		return cookie.substring(name.length + 1, cookie.length);
	  }
	}
	return null;
  }
  
  // Function to update the button text based on cookie value
  function updateButton(cardId) {
	const button = document.getElementById(`button-${cardId}`);
	const cookieName = `card-${cardId}`;
	const count = parseInt(getCookie(cookieName)) || 0;
	
	if(count == 0)
	{
		button.textContent = 'Learn now';

	}
	if(count > 0 && count < 3)
	{
		button.textContent = 'Keep learning'
	}
	if (count >= 3) 
	{
	  button.textContent = 'Your favorite';
	} 

  }
  
  // Load the JSON data from a file and create CourseCard objects
  fetchJSONData('scripts/cards.json').then(jsonData => {
	const cardsData = jsonData.cards;
	const courseCards = [];
  
	cardsData.forEach((card, index) => {
	  const { image, title, description, link, lessons } = card;
	  const courseCard = new CourseCard(image, title, description, link, lessons);
	  courseCards.push(courseCard);
  
	  const cardHTML = `
		<div class="card">
		  <div class="imgContainer">
			<img src="./images/${card.image}" alt="">
		  </div>
			<p class="myTitle">${card.title}</p>
			<p class="content">${card.description}</p>
			<p class="info"><i class="fa-solid fa-film"></i> ${card.lessons} lessons</p>
			<button id="button-${index}">Learn now</button>
		</div>
	  `;
  
	//   if (index < 3)
		$('#cards1').append(cardHTML);
	//   else
		// $('#cards2').append(cardHTML);
  
	  // Attach event listener to the button
	  $(`#button-${index}`).on('click', function () {
		const cookieName = `card-${index}`;
		const count = parseInt(getCookie(cookieName)) || 0;
		setCookie(cookieName, count + 1, 365);
		updateButton(index);
		window.location.href = card.link;
	  });
  
	  updateButton(index);
	});
  
	// Print the created CourseCard objects
	console.log(courseCards);
  });
  

  function myAnimation() {
	anime({
	  targets: '#mainTitle',
	  translateX: 250,
	  opacity: 1,
	  duration: 2000
	});
  
	anime({
	  targets: '.section1 h1',
	  translateX: 250,
	  opacity: 1,
	  duration: 2000
	});

	anime({
	  targets: '#pBackground',
	  opacity: 1,
	  duration: 5000
	});
  }

  $(window).on("load", function(){
	myAnimation();
  });