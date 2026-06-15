function reveal(){
    const reveals=document.querySelectorAll('.reveal');

    reveals.forEach(item=>{
        const top=item.getBoundingClientRect().top;
        const height=window.innerHeight;

        if(top < height-100){
            item.classList.add('active');
        }
    });
}

window.addEventListener('scroll',reveal);
reveal();