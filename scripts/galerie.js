class Card {
    constructor(imageSrc, title, description, rating) 
    {
      this.imageSrc = imageSrc;
      this.title = title;
      this.description = description;
      this.rating = 0;
    }

    rate(ratingValue)
    {
        this.rating = ratingValue;

        if(ratingValue === 0)
            localStorage.removeItem(this.title);
        else
            localStorage.setItem(this.title, ratingValue);
    }

    like()
    {
        this.rating = 1;
        localStorage.setItem(this.title, 1);
    }

    unlike()
    {
        this.rating = 0;
        localStorage.removeItem(title);
    }

    dislike()
    {
        this.rating = -1;
        localStorage.setItem(this.title, -1);
    }

    undislike()
    {

    }
}


const cards = [];

function parseCardsXML(xmlData) 
{
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, "application/xml");
  
    const cardElements = xmlDoc.getElementsByTagName("card");
    // const cards = [];
  
    for (let i = 0; i < cardElements.length; i++) 
    {
      const cardElement = cardElements[i];
      const imageSrc = cardElement.querySelector("image-src").textContent;
      const title = cardElement.querySelector("title").textContent;
      const description = cardElement.querySelector("author").textContent;
      const rating = cardElement.querySelector("rating").textContent;
  
      const card = new Card(imageSrc, title, description, rating);
      cards.push(card);
    }
  
    // Example usage
    console.log(cards);
}


function parseXMLFromFile(file) 
{
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () 
    {
      if (xhr.readyState === 4 && xhr.status === 200) 
      {
        const xmlData = xhr.responseText;
        parseCardsXML(xmlData);
        loadCard();
        myAnimation();
      }
    };
    xhr.open("GET", file, true);
    xhr.send();
  }

  const xmlFile = "scripts/cardsXML.xml";
  parseXMLFromFile(xmlFile);
  

function toggleRating(elementParent, element) 
{
    let grandparent = $(elementParent).parent();
    let parents = grandparent.children();

    let children = $(elementParent).children();
    let index = 0;
    let toggle = 0;

    
    var title = parents[0].innerText;

    
    console.log(title);
    if ($(element).hasClass("fa-regular")) 
    {
      $(element).removeClass("fa-regular");
      $(element).addClass("fa-solid");
      toggle = 1;
      if ($(element).is(children.eq(0)))
      {
        console.log("am apasat like");
        cards.filter((card) => card.title === title)[0].rate(1);
      }
      else
      {
        console.log("am apasat dislike");
        
      cards.filter((card) => card.title === title)[0].rate(-1);
      }
    } 
    else 
    {
      $(element).removeClass("fa-solid");
      $(element).addClass("fa-regular");
      if ($(element).is(children.eq(0))) 
        console.log("am dezapasat like");
      else
        console.log("am dezapasat dislike");
      cards.filter((card) => card.title === title)[0].rate(0);
    }
  
    if ($(element).is(children.eq(0)))
    {
      index = 1;
    }
  
    if (toggle === 1) 
    {
      if (children.eq(index).hasClass('fa-solid')) 
      {
        children.eq(index).removeClass("fa-solid");
        children.eq(index).addClass("fa-regular");
        // cards.filter((card) => card.title === title)[0].rate(-1);

      }
    }
  
    event.stopPropagation();
  }
  
  
  function toggleEffect(element) 
  {
    let children = $(element).children();
    // console.log("child 0", children.eq(0).attr('class'), children.eq(0).css('filter'));
  
    console.log("!!", children.length);
    if (children.eq(0).css('filter') === "blur(0px)") 
    {
      children.eq(0).css('filter', 'blur(4px)');
      children.eq(1).css('opacity', '1');
  
      console.log("da");
      console.log("child 0", children.eq(0).attr('class'), children.eq(0).css('filter'));
      children.eq(1).children().eq(2).css('pointer-events', 'auto');
    } 
    else 
    {
      children.eq(0).css('filter', 'blur(0px)');
      children.eq(1).css('opacity', '0');
  
      children.eq(1).children().eq(2).css('pointer-events', 'none');
    }
  }
  
  function myAnimation() 
  {
    anime({
      targets: '.card',
      translateY: -250,
      duration: 1000,
      delay: anime.stagger(100) // increase delay by 100ms for each element.
    });
  }




function loadCard() 
{
    for (let i = 0; i < cards.length; i++) 
    {
      const mainDiv = $('<div class="card"></div>');
      const image = $('<img class="card-img">').attr('src', 'images/' + cards[i].imageSrc);
      const overlayDiv = $('<div class="card-overlay"></div>');
      const title = $('<h2 class="card-title"></h2>').text(cards[i].title);
      const author = $('<p class="card-author"></p>').text(cards[i].description);
      const buttonDiv = $('<div class="card-buttons"></div>');
      const likeButton = $('<i class="fa-regular fa-thumbs-up" onclick="toggleRating(this.parentElement, this)"></i>');
      const dislikeButton = $('<i class="fa-regular fa-thumbs-down" onclick="toggleRating(this.parentElement, this)"></i>');
  
      if(localStorage.getItem(cards[i].title) !== null)
        if(localStorage.getItem(cards[i].title) === "1")
        {
            likeButton.removeClass("fa-regular");
            likeButton.addClass("fa-solid");
        }
        else
        {
            dislikeButton.removeClass("fa-regular");
            dislikeButton.addClass("fa-solid");
        }


      buttonDiv.append(likeButton);
      buttonDiv.append(dislikeButton);
  
      overlayDiv.append(title);
      overlayDiv.append(author);
      overlayDiv.append(buttonDiv);
  
      mainDiv.append(image);
      mainDiv.append(overlayDiv);
  
      $('.cards-container').append(mainDiv);

      console.log(mainDiv);
    }
  }
  

  
  $(document).ready
  (
    function() 
    {
    myAnimation();

  
    if (!window.matchMedia('(max-width: 1300px)').matches) 
    {
      console.log("nu");
      return;
    }
  
    console.log("media query matches");
    const cards = $(".card");
  
    console.log(cards.length);
    cards.on('click', function() 
    {
      toggleEffect($(this));
    });
  });
  
  $(window).on("load", function(){
    myAnimation();
    });
