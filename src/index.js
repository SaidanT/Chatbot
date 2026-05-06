import express from 'express';
import cors from 'cors';
import { processMessage } from './tutorService.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json()); //Allos Express to understand JSON

app.get('/api/status', (req, res) => {
  res.json({ status: 'Servidor de StudiBot funcionando' });
});


app.post('/api/chat', async (req, res) => {
  const { chatId, texto } = req.body;

  if (!chatId || !texto) {
    return res.status(400).json({ error: 'Faltan datos: chatId o texto' });
  }

  try {
    console.log(`Procesando mensaje para el chat ${chatId}...`);
    const respuestaIA = await processMessage(chatId, texto);
    
    res.status(200).json({ 
      success: true, 
      respuesta: respuestaIA 
    });
  } catch (error) {
    console.error("Error en el endpoint /api/chat:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Arrancar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});