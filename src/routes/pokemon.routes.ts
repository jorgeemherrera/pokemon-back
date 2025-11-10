import { Router } from "express";
import {
  fetchPokemons,
  fetchPokemonById,
  fetchPokemonBySearch,
} from "@controllers/pokemon.controller";

const router = Router();
router.get("/", fetchPokemons);
router.get("/:id", fetchPokemonById);
router.get("/search/:search", fetchPokemonBySearch);

export default router;
