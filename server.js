const express = require('express');
const app = express();

app.use(express.json());

let listaFilmes = [];
let contadorId = 1;

// cadastrar filme
app.post('/filmes', (req, res) => {
  const { titulo, genero, ano } = req.body;
  

  // validação básica
  if (!titulo || !genero || !ano) {
    return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios' });
  }

  const novoFilme = {
    id: contadorId++,
    titulo,
    genero,
    ano,
    ativo: true
  };

  listaFilmes.push(novoFilme);

  res.status(201).json(novoFilme);
});

// listar filmes
app.get('/filmes', (req, res) => {
  let resultado = listaFilmes.filter(f => f.ativo);

  const { genero, ano } = req.query;

  if (genero) {
    resultado = resultado.filter(f => f.genero.toLowerCase() === genero.toLowerCase());
  }

  if (ano) {
    resultado = resultado.filter(f => f.ano == ano);
  }

  res.json(resultado);
});

// buscar por id
app.get('/filmes/:id', (req, res) => {
  const filme = listaFilmes.find(f => f.id == req.params.id && f.ativo);

  if (!filme) {
    return res.status(404).json({ erro: 'Filme não localizado' });
  }

  res.json(filme);
});

// atualizar
app.put('/filmes/:id', (req, res) => {
  const filme = listaFilmes.find(f => f.id == req.params.id);

  if (!filme) {
    return res.status(404).json({ erro: 'Filme não encontrado para atualização' });
  }

  const { titulo, genero, ano } = req.body;

  if (titulo) filme.titulo = titulo;
  if (genero) filme.genero = genero;
  if (ano) filme.ano = ano;

  res.json(filme);
});

// remoção lógica
app.delete('/filmes/:id', (req, res) => {
  const filme = listaFilmes.find(f => f.id == req.params.id);

  if (!filme) {
    return res.status(404).json({ erro: 'Não foi possível remover o filme' });
  }

  filme.ativo = false;

  res.json({ mensagem: 'Filme desativado com sucesso' });
});

app.listen(3000, () => {
  console.log('API rodando em http://localhost:3000');
});

app.get('/', (req, res) => {
  res.send('API de Filmes funcionando corretamente!');
});

app.get('/', (req, res) => {
  res.redirect('/filmes');
});

