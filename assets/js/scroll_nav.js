const mainHeader = document.querySelector( 'header' )

window.addEventListener('scroll', function(){
    if(this.scrollY > 50){
        mainHeader.classList.add('scroll');
    }else{
        mainHeader.classList.remove('scroll');
    }
})
