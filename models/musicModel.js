// models/userModel.js 
const pool = require('../db'); 

exports.findAll = async () => { 
    const text = 'SELECT id, Musica, Cantor, ano_lancado,  link_musica FROM musicas ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

exports.create = async (Musica, Cantor, ano_lancado,  link_musica) => { 
    const text = `
        INSERT INTO Musicas (Musica, Cantor, ano_lancado,  link_musica)
        VALUES($1, $2, $3, $4) 
        RETURNING *`; 
    const values = [Musica, Cantor, ano_lancado,  link_musica];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

exports.update = async (id, Musica, Cantor, ano_lancado,  link_musica) => {
    const text = `
        UPDATE Musicas 
        SET Musica = $1, cantor = $2, ano_lancado = $3, link_musica = $4 
        WHERE id = $5 
        RETURNING *`;
    const values = [Musica, Cantor, ano_lancado,  link_musica, id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};

exports.delete = async (id) => {
    const text = 'DELETE FROM Musicas WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};