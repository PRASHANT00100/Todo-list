const uuid = require('uuid').v4; 
let Tasks =[
    {      
        id:uuid(),
        title:"Sample Task",
        description:"this is a sample task description",

    },
    {
         id:uuid(),
        title:"Sample Task 2",
        description:"this is a sample task 2 "
    },
    {
         id:uuid(),
        title:"Sample Task 3",
        description:"this is a sample task 3"
    },
   
]
module.exports = Tasks;
