import { DataTypes, Model } from "sequelize";
import {sequelize} from "../connection.js"


export class postModel extends Model {}
postModel.init({
     id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    Title:{
        type:DataTypes.STRING,
        required:true,
        
    },
    Content:{
        type:DataTypes.TEXT,
        allowNull:false,
    },
    userID:{
        type:DataTypes.INTEGER,
        references:{
            model:'users',
            key:'id'
        }
    },
},{
    sequelize,
    modelName:'Posts',
    timestamps:true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})
