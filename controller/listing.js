const Listing=require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });


module.exports.index=async (req,res)=>{
    const listings=await Listing.find();
    res.render("listings/index.ejs",{listings})
}

module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new.ejs")
}

module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id).populate({path:"reviews", populate:{path:"author"}}).populate("owner");
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing})
}

module.exports.createListing=async (req,res)=>{
    let response=await geocodingClient.forwardGeocode({
        query: req.body.listing.location,
        limit: 2
      })
      .send()
      
    // let {title,description,image,price,location,country} = req.body

   // if(!req.body.listing){
   //     throw new ExpressError(400,"Send a valid data for listing")
   // }

   let url=req.file.path;
   let filename=req.file.filename;
   let newListing=new Listing(req.body.listing);
   newListing.owner=req.user._id;
   newListing.image={url, filename};
   newListing.geometry=response.body.features[0].geometry;
   let savedListing=await newListing.save();
   console.log(savedListing);
   req.flash("success", "New Listing Created!")
   res.redirect("/listings")
}

module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings")
    }
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("listings/edit.ejs",{listing , originalImageUrl})
}

module.exports.updateListing=async (req,res)=>{
    // if(!req.body.listing){
    //     throw new ExpressError(400,"Send a valid data for listing")
    // }
    let {id}=req.params;
    let listing=await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if(typeof req.file!="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        listing.image={url, filename};
        console.log(listing)
        await listing.save();
    }
    req.flash("success", "Listing Updated!")
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    const deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success", "Listing Deleted!")
    res.redirect("/listings");
}

module.exports.searchListing = async (req, res) => {
    let { q } = req.query;

    if (!q) {
        req.flash("error", "Please enter something to search!");
        return res.redirect("/listings");
    }

    // Agar input number hai → price ke hisaab se search
    let query = {};
    if (!isNaN(q)) {
        query.price = q;  // exact price match
    } else {
        // Agar text hai → title ya country me search kare
        query = {
            $or: [
                { title: { $regex: q, $options: "i" } },
                { country: { $regex: q, $options: "i" } },
                { location: {$regex: q, $options: "i"}},
            ]
        };
    }

    const listings = await Listing.find(query);

    if (listings.length === 0) {
        req.flash("error", "No listings found!");
        return res.redirect("/listings");
    }

    res.render("listings/search.ejs", { listings });
};