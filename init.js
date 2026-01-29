const mongoose = require('mongoose');
const Chat = require('./models/chat.js');

main()
.then(res => {
    console.log("MongoDB connected")
})
.catch(e => {
    console.log(e)
})
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/inbox')
}

let allChats = [
  {
    from: "nisha",
    to: "prakshal",
    msg: "done with api now starting with mongo",
    sent_at: new Date()
  },
  {
    from: "prakshal",
    to: "nisha",
    msg: "nice 👍 mongo thoda easy lagega",
    sent_at: new Date()
  },
  {
    from: "nisha",
    to: "aakash",
    msg: "kal ka assignment submit kiya?",
    sent_at: new Date()
  },
  {
    from: "aakash",
    to: "nisha",
    msg: "haan abhi just upload kiya",
    sent_at: new Date()
  },
  {
    from: "nisha",
    to: "riya",
    msg: "node.js samajh aa raha hai?",
    sent_at: new Date()
  },
  {
    from: "riya",
    to: "nisha",
    msg: "haan thoda thoda 😅",
    sent_at: new Date()
  },
  {
    from: "prakshal",
    to: "aakash",
    msg: "git push kiya kya?",
    sent_at: new Date()
  },
  {
    from: "aakash",
    to: "prakshal",
    msg: "haan repo updated hai",
    sent_at: new Date()
  },
  {
    from: "nisha",
    to: "mentor",
    msg: "mongodb schema clear ho gaya",
    sent_at: new Date()
  },
  {
    from: "mentor",
    to: "nisha",
    msg: "great 👍 ab models pe kaam karo",
    sent_at: new Date()
  },
  {
    from: "riya",
    to: "prakshal",
    msg: "kal meeting hai ya nahi?",
    sent_at: new Date()
  },
  {
    from: "prakshal",
    to: "riya",
    msg: "haan 5 baje online",
    sent_at: new Date()
  }
];

Chat.insertMany(allChats)
.then(r => {
    console.log(r)
})
.catch(e => {
    console.log(e)
})
