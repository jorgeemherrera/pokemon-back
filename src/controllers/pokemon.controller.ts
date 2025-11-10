import { Request, Response } from "express";
import {
  getPokemons,
  getPokemonById,
  getPokemonBySearch,
} from "@services/pokeapi.service";

export const fetchPokemons = async (request: Request, response: Response) => {
  try {
    const limit = Number(request.query.limit) || 9;
    const offset = Number(request.query.offset) || 0;
    const sort = String(request.query.sort) || "number";

    const data = await getPokemons({ limit, offset, sort });
    response.status(200).json(data);
  } catch (error) {
    response.status(500).json({ message: "Error fetching data", error });
  }
};

export const fetchPokemonById = async (
  request: Request,
  response: Response
) => {
  try {
    const id = Number(request.params.id);
    const data = await getPokemonById(Number(id));
    response.status(200).json(data);
  } catch (error) {
    response.status(500).json({ message: "Error fetching data", error });
  }
};

export const fetchPokemonBySearch = async (
  request: Request,
  response: Response
) => {
  try {
    const search = String(request.params.search);
    const data = await getPokemonBySearch(search);
    response.status(200).json(data);
  } catch (error) {
    response.status(500).json({ message: "Error fetching data", error });
  }
};
