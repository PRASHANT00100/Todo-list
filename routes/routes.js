const express = require('express');
const router = express().router;
const uuid = require('uuid').v4;
const Tasks = require('../data/data');



router.get('/', (req, res) => {
  res.render('Task.ejs', {Tasks});
});

router.get("/new", (req , res)=>{
   res.render("NewTask.ejs");
})

router.post('/', (req, res) => {
   let {title, description} = req.body;
   let id = uuid();
    Tasks.push({title, description, id});
    res.redirect('/task');
});

router.get('/:id', (req, res) => {
  const { id } = req.params;
  const task = Tasks.find(task => task.id === id); 
  if (!task) {
    return res.status(404).send("Task not found");
  }
  res.render('ShowTask.ejs', { task });
});

router.get('/:id/edit',(req,res)=>{
   const {id} = req.params;
   const task = Tasks.find((task) => task.id === id);
   res.render('EditTask.ejs', {task});
});

router.put('/:id', (req, res) => {
    const {id} = req.params;
    const {title, description} = req.body;
    const task = Tasks.find((task) => task.id === id);
    task.title = title;
    task.description = description;
    res.redirect('/task');
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const index = Tasks.findIndex(task => task.id === id);
  if (index !== -1) {
    Tasks.splice(index, 1); 
  }
  res.redirect('/task');
});

module.exports = router;