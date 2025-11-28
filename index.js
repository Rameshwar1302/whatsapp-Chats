const express = require('express');
const app = express();
const port = 3000;  
const path = require('path');
const mongoose = require('mongoose');
const Chat = require('./models/chat.js');

const methodOverride = require('method-override');
const { ifError } = require('assert');

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.use(express.json());
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

main().then(() => console.log('Connected to MongoDB'))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
 
app.get('/', (req, res) => {
  res.send('Hello World!');
});

//index route to display all chats
app.get('/chats', async (req, res) => {
  let chats = await Chat.find();
  res.render('chat',{chats});
});
//route to display form to create new chat
app.get('/chats/new', (req, res) => {
  res.render('newchat');
});
//route to handle form submission and create new chat
app.post('/chats', async (req, res) => {
 const {from,to,msg} = req.body;
 const chat = new Chat({from,to,msg});
 await chat.save();
 res.redirect('/chats');
});

app.get('/chats/:id/edit', async (req, res) => {
  const { id } = req.params;
  const chat = await Chat.findById(id);
   if (!chat) {
    return res.status(404).send('Chat not found'); 
  }
  res.render('edit', { chat });
});

app.patch('/chats/:id', async (req, res) => {
  const { id } = req.params;
  const { from, to, msg } = req.body;
  await Chat.findByIdAndUpdate(id, { from, to, msg, timestamp: Date.now() });
  res.redirect('/chats');
});

app.delete('/chats/:id', async (req, res) => {
  const { id } = req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect('/chats');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});