import mongoose from "mongoose";

const ApiSchema = new mongoose.Schema({
name: String,
description: String,
category: String,

auth: String,
https: Boolean,
cors: String,

link: String,

baseUrl: String,
exampleEndpoint: String,
method: String,

isTestable: Boolean,

tags: [String],

createdAt: {
type: Date,
default: Date.now,
},
});

export default mongoose.models.Api || mongoose.model("Api", ApiSchema);
