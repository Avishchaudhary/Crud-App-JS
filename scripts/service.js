//service contains-> business logic(my case is -> CRUD logic)
//make an object of all task -> that i have need in my application
import Task from './model.js';
export const ToDoService={
    tasks:[], //its a array that store value in key:value
    //addTask:function(){} -> its a old way
    addTask(taskObject){
        const task=new Task(taskObject.id, taskObject.name, taskObject.desc);
        this.tasks.push(task); //this lagane se humne usko access kar diya  kyoki ye local to hai nahi-> this is how we build a logic of add task
    },
    totalTask(){
        return this.tasks.length;
    },
    deleteTask(){
        // Filter the array, keeping only tasks where 'isDeleted' is false
        this.tasks = this.tasks.filter(task => !task.isDeleted);
        // Return the new, filtered list to the controller
        return this.tasks;
    },
    toggle(id){
        const taskObject = this.searchTask(id);
        if(taskObject){
            taskObject.isDeleted = !taskObject.isDeleted;
        }
    },
    searchTask(id){
        return this.tasks.find(function(task){
            return task.id == id;
        })
    },
    updateTask(){

    },
    countMarkTask(){
        const arr = this.tasks.filter(function(task){
            return task.isDeleted == true;
        });
        return arr.length;
    },
    countUnMarkTask(){
        return this.tasks.length - this.countMarkTask();
    },
    sortTask(){

    }
}