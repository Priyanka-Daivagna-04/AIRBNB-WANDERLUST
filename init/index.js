const mongoose = require("mongoose")
const Listing = require("../models/listings")
const initdata = require("./data")

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust"

main().then(() => {
    console.log("The connection to database is successful");

}).catch((err) => {
    console.log(err);

})
async function main() {
    await mongoose.connect(MONGO_URL)
}

const initDB = async ()=>{
    await Listing.deleteMany({})
    await Listing.insertMany(initdata.data)
    console.log("The data was initialised")

}

initDB()