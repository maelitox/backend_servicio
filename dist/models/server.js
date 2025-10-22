import express, {} from "express";
import cors from "cors";
import routeServicio from "../routes/servicio.js";
import db from "../db/connection.js";
class Server {
    app;
    port;
    constructor() {
        this.app = express();
        this.port = process.env.PORT || '3001';
        this.listen();
        this.midlewares();
        this.routes();
        this.dbConnect();
    }
    listen() {
        this.app.listen(this.port, () => {
            console.log(`Aplicacion corriendo en el puerto ${this.port}`);
        });
    }
    routes() {
        this.app.get('/', (req, res) => {
            res.json({
                msg: 'API Working'
            });
        });
        this.app.use('/api/servicios', routeServicio);
    }
    midlewares() {
        this.app.use(express.json());
        this.app.use(cors());
    }
    async dbConnect() {
        try {
            await db.authenticate();
            console.log("Base de datos conectada");
        }
        catch (error) {
            console.log(error);
            console.log("Error al conectarse a la base de datos");
        }
    }
}
export default Server;
//# sourceMappingURL=server.js.map