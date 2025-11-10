import express, { Application } from "express";
import cors from "cors";
import dotnev from "dotenv";
import authRoutes from "@routes/auth.routes";
import pokemonRoutes from "@routes/pokemon.routes";

dotnev.config();

const app: Application = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/pokemons", pokemonRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
