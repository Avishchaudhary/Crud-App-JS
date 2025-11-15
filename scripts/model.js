//structure of on object -> (task-id,name,desc)
class Task{
    constructor(id, name, desc){
        this.id=id;
        this.name=name;
        this.desc=desc;
        this.isDeleted=false;
    }
}
export default Task; //aisa karne par ye same to same service mei chala gaya