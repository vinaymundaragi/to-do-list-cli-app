let todo = [];

let req = prompt("Please Enter your request");

while(true){
    if(req == "quit"){
        console.log("quitting app");
        break;
    }else if(req == "list"){
        for(let i=0; i<todo.length; i++){
            console.log("-------------------------");
            console.log(i, todo[i]);
            console.log("-------------------------");
        }
    }else if(req == "add"){
        let taskAdd = prompt("Please enter the task you want to add");
        todo.push(taskAdd);
        console.log("task has been added");
        req = prompt("Please Enter your request");
    }else if(req == "delete"){
        let deleteTaskIndex = prompt("Please enter the index of task to be deleted")
        todo.splice(deleteTaskIndex, 1);
    }else{
        console.log("Incorrect request");
    }
}
