let inp = document.querySelector('input');
let add = document.getElementById('add')
let content = document.getElementById('content');
let edit = null;
let arr = JSON.parse(window.localStorage.getItem('cont')) || [];
function show(){
    content.innerHTML = "";
    arr.forEach((e,index) => {
            content.innerHTML += `
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;">
            <p>${e}</p>
            <div>
            <button class="edit" onclick ='EditName(${index})'>Edit</button>
            <button class="delet" onclick ='deleteName(${index})'>delete</button>
            </div>
            </div>
            `
        });
}
show();
add.addEventListener('click' , () => {
    if(inp.value == ""){
        inp.focus();
        return;
    }
    if(edit != null){
        arr[edit] = inp.value;
        edit=null;
        add.innerText = "add";
        add.style.backgroundColor = "red";
    }else{
        arr.push(inp.value);
    }
    window.localStorage.setItem('cont',JSON.stringify(arr));
    inp.value="";
    show();
})
function deleteName(index){
    arr.splice(index,1);
    window.localStorage.setItem('cont',JSON.stringify(arr));
    show();
}

function EditName(index){
    add.innerText = "Edit";
    add.style.backgroundColor = "aqua";
    inp.value = arr[index];
    inp.focus();
    edit = index;
}