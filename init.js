const mongoose = require('mongoose');
 const Chat = require('./models/chat.js');

 main().then(() => console.log('Connected to MongoDB'))
 .catch(err => console.log(err));
 
 async function main() {
   await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
 }

Chat.insertMany([
    { from: 'Alice', to: 'Bob', msg: 'Hello Bob!' },
    { from: 'Bob', to: 'Alice', msg: 'Hi Alice!' },
    { from: 'Alice', to: 'Charlie', msg: 'Hey Charlie!' },
    { from: 'Charlie', to: 'Alice', msg: 'Hello Alice!' },
    { from: 'Bob', to: 'Charlie', msg: 'What\'s up Charlie?' },
    { from: 'Charlie', to: 'Bob', msg: 'All good Bob!' }
]).then(() => {
    console.log('Sample chat messages inserted');
}).catch(err => {
    console.log('Error inserting chat messages:', err);
});

