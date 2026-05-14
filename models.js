import { Sequelize } from 'sequelize'

export const db = new Sequelize({
    dialect: 'sqlite',
    storage: './storage/db.sqlite'
})

export const Users = db.define ('users', {
    fio: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
    }
})

export const Auto = db.define ('auto', {
    name: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false,
    }
})

export const Requests = db.define ('requests', {
    getAddress: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
    },
    backAddress: {
        type: Sequelize.DataTypes.STRING,
        allowNull: false
    }
})

//Связь авто с заявкой 
Auto.hasMany(Requests);
Requests.belongsTo(Auto);

//Связь пользователя с заявкой
Users.hasMany(Requests);
Requests.belongsTo(Users);

