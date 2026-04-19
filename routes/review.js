const express= require ("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedin , isReviewAuthor, validateReview}=require("../middleware.js")
const reviewController=require("../controller/review.js");

//Review
//Post Review Route
router.post("/",isLoggedin, validateReview, wrapAsync (reviewController.createReview))

//Delete Review Route
router.delete("/:reviewId", isLoggedin, isReviewAuthor, wrapAsync(reviewController.destroyReview))

module.exports=router;