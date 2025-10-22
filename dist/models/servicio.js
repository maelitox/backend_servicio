import { DataTypes } from "sequelize";
import db from "../db/connection.js";
const Servicio = db.define('Servicio', {
    company: {
        type: DataTypes.STRING
    },
    description: {
        type: DataTypes.TEXT
    },
    quantity: {
        type: DataTypes.INTEGER
    },
    price: {
        type: DataTypes.DECIMAL
    },
    fecha: {
        type: DataTypes.DATE
    }
}, {
    createdAt: false,
    updatedAt: false,
    tableName: 'servicios'
});
export default Servicio;
//# sourceMappingURL=servicio.js.map