const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const initData=require("./data.js");

main().then(()=>{
    console.log("successfully connected to the database")
}).catch((err)=>{
    console.log(err)
})

async function main(){
    await mongoose.connect(process.env.ATLASDB_URL);
}

const initDB= async ()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj, owner:"68c6689c7e0288c51e23aa81"}))
    await Listing.insertMany(initData.data);
    console.log("data was initialize");
}

initDB();