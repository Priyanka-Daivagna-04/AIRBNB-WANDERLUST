const express = require("express")
const mongoose = require("mongoose")
const Listing = require("./models/listings")
const path = require("path")
const app = express()
const menthodOverride = require("method-override")
const ejsMate = require("ejs-mate")


const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust"

main().then(() => {
    console.log("The connection to database is successful");

}).catch((err) => {
    console.log(err);

})

app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
//This is to serve the static images and styling to our website
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }))
app.use(menthodOverride("_method"))
//This is to connect to the ejs mate template
app.engine('ejs', ejsMate);


async function main() {
    await mongoose.connect(MONGO_URL)
}

app.get("/", (req, res) => {
    res.send("Hi, this is root")
})


// app.get("/testListing", async (req, res) => {
//     let sampleListing = new Listing({
//         title: "My New Villa",
//         description: "By the beach",
//         price: 1200,
//         location: "Goa",
//         country: "India"
//     })

//     await sampleListing.save()
//     console.log("Sample was saved");
//     res.send("Successful testing")

// })

app.get("/listings", async (req, res) => {
    const allListings = await Listing.find()

    res.render("Listings/index.ejs", { allListings })
})

app.get("/listings/new", async (req, res) => {
    res.render("Listings/new.ejs")
})
//show route
// app.get("/listings/show/:id", async (req, res) => {
//     //    const allListings =  await Listing.find()
//     let { id } = req.params
//     const listing = await Listing.findById(id)

//     res.render("Listings/item.ejs", { listIng })

// })

app.get("/listings/:id", async (req, res) => {
    //    const allListings =  await Listing.find()
    let { id } = req.params
    const listing = await Listing.findById(id)

    res.render("Listings/show.ejs", { listing })

})

//route to get the edit.ejs page
app.get("/listings/edit/:id", async (req, res) => {
    let { id } = req.params
    let listing = await Listing.findById(id)
    console.log("The data to edit was fetched");
    console.log("listing in route:", listing);
    res.render("Listings/edit.ejs", { listing })
})

//route to add the new listings
app.post("/listings", async (req, res) => {
    let { title, description, image, price, location, country } = req.body
    let newList = new Listing({
        title: title,
        description: description,
        image: {
            url: image?.url,
            filename: image?.filename
        },
        price: price,
        location: location,
        country: country
    })

    await newList.save().then((data) => {
        console.log(data)
    })
    console.log("The new data was added to the DB");
    res.redirect("/listings")
})
//put route for the edit.js to update the data
app.put("/listings/:id", async (req, res) => {
    let { id } = req.params
    let { description, image, price, location, country } = req.body
    let editList = await Listing.findByIdAndUpdate(id, {
        description: description,
        image: {
            url: image?.url,
            filename: image?.filename
        },
        price: price,
        location: location,
        country: country

    }, { returnDocument: "after" })
    console.log("The updated list is: ");

    console.log(editList)
    res.redirect("/listings")
})
//route to delete the listing

app.delete("/listings/:id", async (req, res) => {
    let { id } = req.params
    let deleteList = await Listing.findByIdAndDelete(id)
    console.log("The deleted data is");
    console.log(deleteList);


    res.redirect("/listings")
})
const PORT = 8000
app.listen(PORT, () => {
    console.log(`The servver is running on port: ${PORT}`);

})