let todo = [];
let request = prompt("Please enter your request");

while (true) {
    if (request == "quit") {
        console.log("you have quit the program");
        break; // Exits the loop immediately
    } 
    else if (request == "list") { // Changed from 'if' to 'else if'
        console.log("----------");
        for (let i = 0; i < todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("----------");
    } 
    else if (request == "add") {
        let task = prompt("Please enter the task you want to add");
        todo.push(task);
        console.log(task + " added to the list");
    } 
    else if (request == "delete") {
        let index = prompt("Please enter the index of the task you want to delete");
        todo.splice(index, 1);
        console.log("task deleted");
    } 
    else {
        console.log("invalid request");
    }

    // Ask for the next command before looping again
    request = prompt("Please enter your request");
}