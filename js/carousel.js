

//carousel

//Array storage class
let carouselArr = [];



//class Carousel
class Carousel {
    constructor(image, title, url){
        this.image = image;
        this.title = title;
        this.url = url;
    }

    
      
    static Start(arr){
            if(arr && arr.length > 0){
                Carousel._Arr = arr
                Carousel._sequence = 0;
                Carousel._size = arr.length;
                Carousel.Next(); //start
                Carousel._interval = setInterval(function(){ Carousel.Next(); },4000);
            }
    }

    static Next(){
        const carouselImage = document.getElementById('carousel');
        const carouselTitle = document.getElementById('carousel-title');
        const slideAtual = Carousel._Arr[Carousel._sequence];

        carouselImage.innerHTML = `<img src="./img/${slideAtual.image}" alt="${slideAtual.title}">`;
        carouselTitle.innerHTML = `<a href="${slideAtual.url}">${slideAtual.title}</a>`;

        Carousel._sequence++;
        if (Carousel._slideAtual >= Carousel._size) {
            Carousel.sequence = 0;
        }

    }
};





