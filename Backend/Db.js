// database connectivity
const mongoose=require('mongoose');

const Connection=()=>{
    mongoose.connect('mongodb://localhost:27017/Hiii').then(()=>{
        console.log('mongodbConnected');
    }).catch((err)=>{
        console.log(err.message);   
    })
}
module.exports=Connection;