import { DataTypes } from "sequelize";
import {sequelize} from "../connection.js"


export const userModel= sequelize.define('users',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    name:{
        type:DataTypes.STRING,
        required:true,
        
    },
    email:{
        type:DataTypes.STRING,
        unique:true,
        allowNull:false,
    },
    password:{
        type:DataTypes.STRING,
        required:true,
        
    },
    role:{
        type:DataTypes.ENUM('user',"admin"),
        required:true
    }
},{
    timestamps:true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})


