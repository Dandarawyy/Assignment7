import { Sequelize } from "sequelize";

export const sequelize= new Sequelize('test','root','',{
    host: "localhost",
    dialect:"mysql"
})

export const DatabaseConnection=async()=>{
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}


export const databaseSync=async()=>{

try{
  const { userModel }= import('./model/users.model.js')
  const {postModel} = import("./model/posts.model.js")
  const {commentModel} = import("./model/comments.model.js")
  sequelize.sync()
}catch(error)
{
  console.log(error);
  
}
}