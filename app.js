import express from 'express';
import ProdutosRoutes from './routes/ProdutosRoutes.js'

const app = express();
app.use(express.json());

// http:localhost:300/produtos
app.use("/produtos", ProdutosRoutes);

export default app;
