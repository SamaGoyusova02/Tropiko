let Menubar = document.getElementById('Menubar')
function openMenu(){
    if(Menubar.style.height == ''){
        Menubar.style.height = '300px'
        Menubar.style.transition = '.8s ease-in-out'
    }
    else{
        Menubar.style.height = ''
        Menubar.style.transition = '.8s ease-in-out'
    }
    
    
}
//Content
let content = document.getElementById('content')
const ajax = new XMLHttpRequest()
 LoadPage(window.location.hash.slice(1) || 'home')
 function LoadPage(page){
    let file = `content/${page}.htm`
    ajax.open('GET' , file)
    ajax.send()
    ajax.onload = function(){
        if(this.status === 404) LoadPage('error')
        else content.innerHTML = this.response
    }
 }





