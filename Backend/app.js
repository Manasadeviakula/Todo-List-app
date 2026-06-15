let express=require("express");
let {todoModel}=require("./todoModel.js");
let app=express();
const cors = require("cors");
app.use(cors());
app.use(express.json());
app.post("/postTask",async(req,res)=>
{
    let task=await todoModel.create(req.body);
    res.json(
        {
            "status":"success",
            "posted":task
        }
    );
});
app.get("/getTask",async(req,res)=>
{
    let task=await todoModel.find();
    res.json({
        status:"success",
        posted:task,
    })
})
app.delete("/delete/:id",async(req,res)=>
{
    let task=await todoModel.findByIdAndDelete(req.params.id);
    res.json({
        status:"deleted",
        deleted:task,
    });
});
app.put("/update/:id",async(req,res)=>{
try
{
    let task=await todoModel.findByIdAndUpdate(req.params.id,req.body,
        {new:true}
    );
    res.json({
        status:"updated",
        updated:task,
    });
}
catch(error)
{
    res.status(500).json({
        status:error,
        message:error.message,
    });
}
});
module.exports={app};