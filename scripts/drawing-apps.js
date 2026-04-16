class DrawingApp {
    constructor(image, alt, link, title) {
        this.image = image;
        this.alt = alt;
        this.title = title;
        this.link = link;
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

function createDrawingApps(jsonData) {
    const appsData = jsonData.apps;
    const drawingApps = [];
  
    appsData.forEach(app => {
        const { image, link, title } = app;
        const drawingApp = new DrawingApp(image, "drawing app icon", link, title);
        drawingApps.push(drawingApp);
    });
  
    return drawingApps;
}

fetchJSONData('/scripts/drawing-apps.json')
	.then(jsonData => {
        const drawingApps = createDrawingApps(jsonData);

        drawingApps.forEach(app => {
            const appHTML = `
                <div>
                    <a href="${app.link}">
                        <img src="./images/${app.image}" alt="${app.alt}">
                    </a>
                    <p>${app.title}</p>
                </div>
            `;

            $('#apps').append(appHTML);
        })
        console.log(drawingApps)

	});