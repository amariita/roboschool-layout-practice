

let carousel = document.getElementById("carousel")



 let width = 250; 
 let count = 4; 

 let list = carousel.querySelector('ul');
 let listElems = carousel.querySelectorAll('li');

 let position = 0; 
 carousel.querySelector('.prev').onclick = function() {
    console.log(carousel)
    position += width * count;
    
    position = Math.min(position, 0)
    list.style.marginLeft = position + 'px';
 }
 carousel.querySelector('.next').onclick = function() {
    position -= width * count;
    
    position = Math.max(position, -width * (listElems.length - count));
    list.style.marginLeft = position + 'px';
  };