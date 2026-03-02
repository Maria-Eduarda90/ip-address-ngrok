const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.static(__dirname));
const PORT = 8080;

app.use((req, res, next) => {
    res.setHeader('ngrok-skip-browser-warning', 'true');
    next();
});

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, '..')));

app.post('/capture', (req, res) => {
    const data = req.body;
    
    console.log('Dados recebidos:', data);
    
    const filename = path.join(__dirname, 'dados_capturados.json');
    let existingData = [];
    
    if (fs.existsSync(filename)) {
        const fileContent = fs.readFileSync(filename, 'utf8');
        if (fileContent) {
            existingData = JSON.parse(fileContent);
        }
    }
    
    existingData.push(data);
    fs.writeFileSync(filename, JSON.stringify(existingData, null, 2));
    
    console.log('Dados salvos! Total de registros:', existingData.length);
    res.status(200).json({ success: true });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'teste.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📍 Acesse: http://localhost:${PORT}`);
});