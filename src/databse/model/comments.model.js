import { DataTypes, Model } from "sequelize";
import {sequelize} from "../connection.js"


export class commentsModel extends Model {}
commentsModel.init({
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    Content:{
        type:DataTypes.TEXT,
        allowNull:false,
    },
    postID:{
        type:DataTypes.INTEGER,
        references:{
            model:'posts',
            key:'id'
        }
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
    modelName:'comments',
    timestamps:true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
})
