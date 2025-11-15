//glue b/w -> View and  Model/service
import {ToDoService } from "./service.js";
window.addEventListener('load',init);
function bindEvents(){
    //(button mei id=add -> to access this used this # syntax) and querySelector -> part of dom
    document.querySelector('#add').addEventListener('click', addNewTask);
    document.querySelector('#delete').addEventListener('click',deleteForEver);
    document.querySelector('#update').addEventListener('click',updateRecord);
    document.querySelector('#save').addEventListener('click',saveRecords);
    document.querySelector('#search').addEventListener('click',showHideSearchPopup);
    document.querySelector('#searchPopup').classList.toggle('hide');
    document.querySelector('#closePopup').addEventListener('click',function(){
        showHideSearchPopup();
        printAllTask(ToDoService.tasks);
    });
    document.querySelector('#search-id').addEventListener('keyup',searchById);
}
function searchById(){
    const id=document.querySelector('#search-id').value;
    const taskObject=ToDoService.searchTask(id);
    if(taskObject){
        document.querySelector('#task-list').innerHTML='';
        printTask(taskObject);
    }

}

function showHideSearchPopup(){
    document.querySelector('#searchPopup').classList.toggle('hide');
}

function loadRecords(){
    if(localStorage && localStorage.tasks){
        console.log('All Task ',localStorage.tasks);
        printAllTask(JSON.parse(localStorage.tasks));
        ToDoService.tasks=JSON.parse(localStorage.tasks); //we preserve this -> vzoc i do search
    }
    else{
        alert("Old Browser No Local Storage Or No Saved Task..");
    }
}

function saveRecords(){
    if(localStorage){
        localStorage.tasks=JSON.stringify(ToDoService.tasks);
        alert("Record Saved..");
    }
    else{
        alert("Old Browser No Local Storage..");
    }
}
function clearAllFields(){
    document.querySelector('#id').innerText='';
    document.querySelector('#name').value='';
    document.querySelector('#desc').value='';
    document.querySelector('#name').focus();
}
function updateRecord(){
    for(let key in taskObject){
        if(key == 'isDeleted'){
            continue;
        }
        if(key== 'id'){
            taskObject[key]=document.querySelector(`#${key}`).innerText;
            continue;
        }
        taskObject[key]=document.querySelector(`#${key}`).value;
    }
    printAllTask(ToDoService.tasks); 
    clearAllFields();
    document.querySelector('#id').innerText=taskid;
}
var fn;

function disableDeleteButton(){
    const deleteButton=document.querySelector('#delete');
    deleteButton.disabled=true;
    const editButton=document.querySelector('#update');
    editButton.disabled =true;
    const addButton =document.querySelector('#add');
    addButton.disabled=false;
}

function init(){
    disableDeleteButton();
    updateCount();
    bindEvents();
    loadRecords();
    fn=(function (){
    var count=0;
    function autoIncrement(){
        count++;
        return count;
    }
    return autoIncrement;
})();
    document.querySelector('#id').innerText = fn();
}
function deleteForEver(){
    console.log('Delete all marked records');
    const tasks=ToDoService.deleteTask();  
    printAllTask(tasks);
}

function printAllTask(tasks){
    document.querySelector('#task-list').innerHTML='';
    tasks.forEach(function(task){
        printTask(task);
    });
    updateCount();
    disableDeleteButton();
}
let taskid;
function addNewTask(){
    //first step->read all things
    const taskObject=readFields();
    ToDoService.addTask(taskObject);
    updateCount();
    printTask(taskObject);
    clearAllFields();
    document.querySelector('#id').innerText = fn();
    taskid=document.querySelector('#id').innerText;
}

function updateCount(){
    document.querySelector('#total').innerText= ToDoService.totalTask();
    document.querySelector('#mark-total').innerText=ToDoService.countMarkTask();
    document.querySelector('#unmark-total').innerText=ToDoService.countUnMarkTask();
}

function printTask(taskObject){
    const tbody=document.querySelector('#task-list');
    //tr-> table row--> inside ->td->cell(table data)
    const tr=tbody.insertRow(); //ek blank row build ho jaayegi
    for(let key in taskObject){
        if(key === 'isDeleted'){
            continue;
        }
        const td=tr.insertCell();
        td.innerText=taskObject[key];
    }
    const cell = tr.insertCell();
    cell.appendChild(createIcon('fa-pen',edit, taskObject.id));
    cell.appendChild(createIcon('fa-trash',toggleTask, taskObject.id));
    //cell.innerText='delete edit';
    //cell.innerHTML='<i class="fa-solid fa-pen"></i> <i class="fa-solid fa-trash"></i> '; //this is not good
}
//<i class="fa-solid fa-trash"></i>  --> trash icon
//<i class="fa-solid fa-pen"></i> -->edit icon

function createIcon(className,fn,id){
    const iTag= document.createElement('i');
    iTag.className=`icon fa-solid ${className}`;
    iTag.addEventListener('click',fn);
    iTag.setAttribute('task-id',id);
    return iTag;
}
function toggleTask(){
    const current=this; //current icon clicked 
    console.log('Toggle task call',this);
    const id= this.getAttribute('task-id');
    const tr=current.parentNode.parentNode;
    //tr.className='red'; isse hum usko hata ke nahi aa sakte
    tr.classList.toggle('red'); //ye lage hue ko hata dega aur hate hue ko laga dega
    ToDoService.toggle(id);
    updateCount();
    const deleteButton=document.querySelector('#delete');
    if(ToDoService.countMarkTask()>0){
        deleteButton.disabled=false;
    }
    else{
        deleteButton.disabled=true;
    }
}

let taskObject;

function edit(){
    const id=this.getAttribute('task-id');
    console.log('Edit Task Call ',id);
    taskObject=ToDoService.searchTask(id);
    for(let key in taskObject){
        if(key == 'isDeleted'){
            continue;
        }
        if(key=='id'){
            document.querySelector(`#${key}`).innerText=taskObject[key];
            continue;
        }
        document.querySelector(`#${key}`).value=taskObject[key];
        document.querySelector("#update").disabled=false;
        document.querySelector("#add").disabled=true;
    }
}

function readFields(){
    const fields=['id', 'name', 'desc'];
    //to make a genric way
    const taskObject={}; //object literal
    for(let field of fields){
        if(field=='id'){
            taskObject[field]=document.querySelector(`#${field}`).innerText;
            continue;
        }
        taskObject[field]=document.querySelector(`#${field}`).value;
    }
    return taskObject;
    //console.log('Task object ',taskObject);
    // const id = document.querySelector('#id').value;
    // const name = document.querySelector('#name').value;
    // const desc = document.querySelector('#desc').value;
    //console.log('All Field data is ', id, name, desc);
}