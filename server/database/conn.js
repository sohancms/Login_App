import mongoose from "mongoose";

import { MongoMemoryServer } from "mongodb-memory-server";
import ENV from "../config.js";

async function connect() {
  mongoose.set("strictQuery", true);

  try {
    const db = await mongoose.connect(ENV.ATLAS_URI);
    console.log("Database Connected (Atlas)");
    return db;
  } catch (atlasError) {
    console.log("Atlas error:", atlasError?.message || atlasError);
    console.log("Atlas connection failed, falling back to local memory DB");
    const mongod = await MongoMemoryServer.create();
    const memoryUri = mongod.getUri();
    const db = await mongoose.connect(memoryUri);
    console.log("Database Connected (Memory Server)");
    return db;
  }
}

export default connect;
