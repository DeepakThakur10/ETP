const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Version 2 deployed by Jenkins');
});

app.get('/hi',(req,res)=>{
    res.send('Hello From Docker Swarm');
})

app.listen(3000, () => {
    console.log('Server running on port 3000');
});