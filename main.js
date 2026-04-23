const shareBtn = document.getElementById('share-btn');
const shareRow = document.getElementById('share-row');

shareBtn.addEventListener('click', function(){
    shareRow.classList.toggle('hidden');
    if(shareBtn.ariaExpanded === "true"){
        shareBtn.ariaExpanded = "false"
    } else {
        shareBtn.ariaExpanded = "true"
    }

    

})

