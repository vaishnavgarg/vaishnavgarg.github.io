// Apply the saved light/dark choice before the page is drawn (avoids a flash).
try{if(localStorage.getItem('vaishnav-main-design-theme')==='dark')document.documentElement.dataset.theme='dark'}catch(e){}
