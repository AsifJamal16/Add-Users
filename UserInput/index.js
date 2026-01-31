let inputname=document.querySelector('#inputname');
let inputrole=document.querySelector('#userRole');
let inputbio=document.querySelector('#userbio');
let inputurl=document.querySelector('#userurl');
let submitButton=document.querySelector('.submitbutton');
let userinfosection=document.querySelector('.usersinfo');
submitButton.addEventListener('click',function(e){
    e.preventDefault();
    if(!inputname.value || !inputrole.value || !inputurl.value){
    alert('please fill all required fields');
    return;
    }
    let userdiv=document.createElement('div');
    userdiv.classList.add('userdiv');
    let userimg=document.createElement('img');
    userimg.src = inputurl.value;
    userimg.classList.add('userimg');
    let h2username=document.createElement('h2');
    h2username.textContent=inputname.value;
    h2username.classList.add('usernameh2');

    let h3userrole=document.createElement('h3');
    h3userrole.textContent=inputrole.value;
    h3userrole.classList.add('userrolh3');

    let h4userbio=document.createElement('h4');
    h4userbio.textContent=inputbio.value;
    h4userbio.classList.add('userbioh4');
    
    userinfosection.append(userdiv);
    userdiv.appendChild(userimg)
    userdiv.appendChild(h2username)
    userdiv.appendChild(h3userrole)
    userdiv.appendChild(h4userbio)
    
    //make the all the enteries empty 
    inputname.value = '';
    inputrole.value = '';
    inputbio.value = '';
    inputurl.value = '';
})