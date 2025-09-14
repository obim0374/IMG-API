let accessKey = 'Vq0_IFHAZLI_vFfiz7CQBaxzNp0DtHywnDgJ2Y3hZHs';
let input = document.getElementById('input');
let search = document.getElementById('search');
let imageGallery = document.getElementById('img')
 

const fetchPhotos = async (query = "") => {
    let url = `https://api.unsplash.com/photos/random?client_id=${accessKey}&count=50`; // this gets random images from the API
    
    if (query) {
        url = `https://api.unsplash.com/search/photos?client_id=${accessKey}&query=${query}&per_page=30`; // this takes in a search query
    }

    try {
        const response = await fetch(url);

        if (!response.ok) {

            throw new Error(`HTTP Error! Status: ${response.status}`);
        }


        
        const data = await response.json();

        console.log(data)
        
        const images = query ? data.results : data;

        displayImages(images)
        
    } catch (error) {
        console.error('No results', error.message);
        throw error;
        
    }

}

const displayImages = (images) => {
    imageGallery.innerHTML = "";

    images.forEach(img => {
        const imageElement = document.createElement('img')
        imageElement.src = img.urls.regular;
        imageElement.alt = img.alt_description;
        imageGallery.appendChild(imageElement)
    });
}

search.addEventListener('click', () => {
    const query = input.value.trim();
    
    fetchPhotos(query)

})

console.log('i am a bou')













// const UNSPLASH_ACCESS_KEY = 'tMz06qsCTg3PKrC4IiGN9S8e1C44BQr12wSAHJ8ATIA';  // Replace with your Unsplash API key
// const searchInput = document.getElementById('searchQuery');
// const searchButton = document.getElementById('searchBtn');
// const imageGallery = document.getElementById('imageGallery');


// const fetchPhotos = async (query = '') => {
//     let url = https://api.unsplash.com/photos/random?client_id=${UNSPLASH_ACCESS_KEY}&count=50; // this gets random images from the API
    
//     if (query) {
//         url = https://api.unsplash.com/search/photos?client_id=${UNSPLASH_ACCESS_KEY}&query=${query}&per_page=30; // this takes in a search query
//     }
    
//     // https://api.unsplash.com/photos/random?client_id=tMz06qsCTg3PKrC4IiGN9S8e1C44BQr12wSAHJ8ATIA&count=50
//     try {
//         const response = await fetch(url); // try to fetch the data from the API

//         // Check if response is OK (status 200-299)
//         if (!response.ok) {
//             throw new Error(HTTP Error! Status: ${response.status});
//         }


//         const data = await response.json(); // parse whatever we got into a JSON format.
        
//         console.log(data); // logs that data to the console 
        
//         // if there was a query, use data.results, 
//         // if not use just "data". 
//         // Then assign it to the variable called images.
//         const images = query ? data.results : data;
        
//         displayImages(images);
    
//     } catch (error) {
//         console.error('Error fetching images:', error);
//     }
// }



// // Set an interval to fetch photos every 5 seconds
// let fetchCount = 0; 
// const maxFetches = 10; 

// const fetchInterval = setInterval(() => {
//     fetchPhotos(); 

//     fetchCount++;

//     if (fetchCount == maxFetches) {
//         clearInterval(fetchInterval); // Clear the interval after maxFetches
//         console.log('Stopped fetching photos after', maxFetches, 'fetches.');
//     }
// }, 15000);



// // Function to display images on the page
// function displayImages(myImages) {
//     imageGallery.innerHTML = ''; // Clear previous results

//     myImages.forEach(image => {
//         const imgElement = document.createElement('img');
//         imgElement.src = image.urls.regular;
//         imgElement.alt = image.alt_description || 'Unsplash Image';
//         imgElement.loading = 'lazy'; // Lazy load images

//         imageGallery.appendChild(imgElement);
//     });
// }

// // Event listener for the search button
// searchButton.addEventListener('click', () => {
//     const query = searchInput.value.trim();
//     fetchPhotos(query);
// });

// // Initial load of random photos
// fetchPhotos();
