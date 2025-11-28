const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    from : {
      type :  String,
        required: true
    },
    to : {
      type :  String,
        required: true
    },
    msg :  {
      type :  String,
        required: true
    },
    timestamp : { type: Date, default: Date.now }   
});

const Chat = mongoose.model('chat',chatSchema);

module.exports = Chat;
