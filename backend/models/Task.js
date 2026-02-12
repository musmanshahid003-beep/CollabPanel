import mongoose from 'mongoose'
const TaskSchema=new mongoose.Schema({
    title:{
     type:String,
     require:[true,"Title is required"]
    },
    description:{
        type:String
    },
    status:{
        type:String,
        enum:['todo','in-progress','done'],
        default:'todo'
    }

},{timestamps:true}
);


export default mongoose.model("Task",TaskSchema);