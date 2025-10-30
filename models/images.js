
const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
    url:{
        type: String,
        required: true,
    },
    publicId:{
        type: String,
        required: true,
    },
    uploadedBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",// which user currently uploading images
        required: true,
    },
},
{
    timestamps:true
});

const imageModel = mongoose.model("images", imageSchema);

module.exports = imageModel

