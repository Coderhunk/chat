const mongoose = require('mongoose');
const Chat = require('./models/chats');


main()
.then(() =>{
    console.log("MongoDB connected");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [{
    from:"yash",
    to:"ansh",
    msg:"How are you?",
    created_at: new Date()
},
{from:"raj",
    to:"neha",
    msg:"Let's catch up sometime",
    created_at: new Date()
},
{from:"meena",
    to:"seema",
    msg:"Happy Birthday!",
    created_at: new Date()
},
{from:"john",
    to:"doe",
    msg:"Meeting at 5 PM",
    created_at: new Date()
},
{from:"alice",
    to:"bob",
    msg:"Project deadline is tomorrow",
    created_at: new Date()
},
]

Chat.insertMany(allChats).then((res) => console.log(res)).catch(err => console.log(err));