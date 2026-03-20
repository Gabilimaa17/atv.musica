
const express = require('express'); 
const app = express(); 
const musicRoutes = require('./routes/musicRoutes');  
 
app.use(express.json()); 
 

app.use('/musicas', musicRoutes);  
 
app.listen(3000, () => { 
    console.log('Servidor rodando em http://localhost:3000/musicas'); 
}); 