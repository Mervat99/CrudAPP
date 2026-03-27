const express =require("express");
const mongoose =require("mongoose");
const cors = require("cors");
const UserModel =require("./models/Users")

const app = express();
app.use(cors());
app.use(express.json());

// :127.0.0.1
mongoose.connect("mongodb://localhost:27017/crud");
mongoose.connection.on("connected", () => {
  console.log("MongoDB connected!");
});

mongoose.connection.on("error", (err) => {
  console.log("MongoDB connection error:", err);
});

app.get("/users", async (req, res) => {
    try {
        const users = await UserModel.find({});
        res.json(users);
    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});


app.get("/getUser/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findById(id);
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

app.put("/updateUser/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const user = await UserModel.findByIdAndUpdate(
      id,
      {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
      },
      { new: true } // يرجّع ال updated user
    );
    res.json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

app.post("/createUser", async (req,res)=>{
       try {
    const user = await UserModel.create(req.body);
    res.json(user);
    console.log(user);
  } catch (err) {
    res.status(500).json(err);
    console.log(err);
  }
});

app.delete("/deleteUser/:id",async(req,res)=>{
  try{
  const id = req.params.id;
  const user = await UserModel.findByIdAndDelete(id);
  }
  catch(err){
    res.status(500).json(err)
  }

});
app.listen(3001, '0.0.0.0',()=>{
    console.log("server is runinng")
})