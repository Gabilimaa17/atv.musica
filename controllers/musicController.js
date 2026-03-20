const musicModel = require('../models/musicModel'); 

exports.getMusic = async (req, res) => { 
  try { 
    const Musicas = await musicModel.findAll(); 
    res.json(Musicas);  
  } catch (err) { 
    console.error('Erro ao buscar músicas:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar música' }); 
  } 
}; 

exports.createMusic = async (req, res) => { 
    const { Musica, Cantor, ano_lancado,  link_musica} = req.body;  
     
    if (!Musica || !Cantor || !ano_lancado || !link_musica) { 
        return res.status(400).json({ error: 'Os campos musicas, cantor, ano lançado e link da musica são obrigatórios.' }); 
    } 

    try { 
        const newMusic = await musicModel.create(Musica, Cantor, ano_lancado,  link_musica); 
        res.status(201).json(newMusic);  
    } catch (err) { 
        console.error('Erro ao criar Música:', err); 
        res.status(500).json({ error: 'Erro interno ao criar Música' }); 
    } 
}; 

exports.updateMusic = async (req, res) => { 
    const id = req.params.id; 
    const { Musica, Cantor, ano_lancado,  link_musica} = req.body; 
     
    if (!Musica || !Cantor || !ano_lancado || !link_musica) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        const updatedMusic = await musicModel.update(id, Musica, Cantor, ano_lancado,  link_musica); 
         
        if (!updatedMusic) { 
            return res.status(404).json({ error: 'Música não encontrado.' }); 
        } 

        res.json(updatedMusic);  
    } catch (err) { 
        console.error('Erro ao atualizar música:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar música' }); 
    } 
}; 

exports.deleteMusic = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteMusic = await musicModel.delete(id);
        
        if (!deleteMusic) {
            return res.status(404).json({ error: 'Música não encontrado para exclusão.' });
        }
        
        res.json({ message: 'Música removido com sucesso', user: deleteMusic });
    } catch (err) {
        console.error('Erro ao deletar Música:', err);
        res.status(500).json({ error: 'Erro interno ao deletar Música' });
    }
};