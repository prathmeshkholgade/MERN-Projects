import mongoose from "mongoose";

async function connect() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatapplication");
}

connect()
  .then(() => {
    console.log(" connected to mongoDB ");
  })
  .catch((err) => {
    console.log(err);
  });

export default connect;
