function edit(icon){
  var h1 = document.querySelector('.card-body h1');
  var currentName =h1.innerText;
  var input=document.createElement('input');
  input.type='text';
  input.style.width="20%";
  input.style.height="20px";
  input.style.paddingLeft="5px"
  input.value=currentName;

   var saveBtn =document.createElement('button');
   saveBtn.innerText = "Save"; 
   saveBtn.style.marginLeft="10px";
   saveBtn.style.width="10%";
   saveBtn.onclick=function(){
    var newName=input.value;
    h1.innerText=newName;
    input.remove();
    saveBtn.remove();
   };
   h1.innerText='';
   h1.appendChild(input);
   h1.appendChild(saveBtn);

}
function acceptRequest(icon) {
  var listItem = icon.closest("li");
  var card = listItem.closest(".card");
  var name=listItem.querySelector('span').textContent.trim();
  var imgSrc=listItem.querySelector('img').src;
  var imgAlt=listItem.querySelector('img').alt;
  listItem.remove();
  updateBadge(card);
  addToConnections(name,imgSrc,imgAlt);
}
function rejectRequest(icon) {
  var listItem = icon.closest("li");
  var card = listItem.closest(".card");
  listItem.remove();
  updateBadge(card);
}
function updateBadge(card) {
  var remaining = card.querySelectorAll(".card-list-item").length;
  card.querySelector(".badge").textContent = remaining;
}
function addToConnections(name,imgSrc,imgAlt){
    var newItm=document.createElement('li');
    newItm.className='card-list-item start';
    newItm.innerHTML='<img src="' + imgSrc + '" alt="' + imgAlt + '" class="avatar-s">' + name;
    var connectionsList=document.querySelector('#your-connections .card-list');
    connectionsList.appendChild(newItm);
    updateConnectionsBadge();
}
function updateConnectionsBadge(){
    var connectionsCard=document.querySelector('#your-connections');
    var badge = connectionsCard.querySelector('.badge');
    var count= connectionsCard.querySelectorAll('.card-list-item').length;
    badge.textContent=count;
}

