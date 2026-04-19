const express= require ("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedin , isOwner , validateListing}=require("../middleware.js");
const listingController=require("../controller/listing.js")
const multer  = require('multer')
const {storage}=require("../cloudConfig.js")
const upload = multer({ storage })

//Index Route and Create Route
router.route("/")
.get( wrapAsync(listingController.index))
.post(isLoggedin,upload.single('listing[image][url]'), validateListing, wrapAsync(listingController.createListing));


//New Route
router.get("/new",isLoggedin, listingController.renderNewForm)

//Search
router.get("/search", wrapAsync(listingController.searchListing));

//Show Route and Update Route and Delete Route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put( isLoggedin,isOwner,upload.single('listing[image][url]'), validateListing,wrapAsync(listingController.updateListing))
.delete( isLoggedin, isOwner,wrapAsync(listingController.destroyListing))


//Edit Route
router.get("/:id/edit", isLoggedin, isOwner, wrapAsync(listingController.renderEditForm))

module.exports=router;