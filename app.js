const electionBtn=document.querySelectorAll('.election-btn');

electionBtn.forEach(btn=>{
  btn.addEventListener('click', function(){
    btn.classList.toggle('active');
    const electionDiscription=btn.nextElementSibling;
    const plusIcon=btn.querySelector('.plus');
    const minusIcon=btn.querySelector('.minus');

    if(electionDiscription.style.maxHeight){
      electionDiscription.style.maxHeight=null;
      plusIcon.style.display='block';
      minusIcon.style.display='none';
    }else{
      electionDiscription.style.maxHeight=electionDiscription.scrollHeight+'px';
      plusIcon.style.display='none';
      minusIcon.style.display='block';
    }
  })
})

