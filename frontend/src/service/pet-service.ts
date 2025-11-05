import axios from "axios";
import type { PetDTO, PetInputDTO } from "../models/pet";
import { BASE_URL } from "../utils/system";

export async function findAll(): Promise<PetDTO[]> {

  const response = await axios.get(`${BASE_URL}/pets`);

  return response.data;
}

export async function save(pet: PetInputDTO): Promise<PetDTO> {

  const response = await axios.post(`${BASE_URL}/pets`, pet);
  
  return response.data;
}

export async function deleteById(id: number) {
  await axios.delete(`${BASE_URL}/pets/${id}`);
}

export async function findById(id: number): Promise<PetDTO> {
  const response = await axios.get(`${BASE_URL}/pets/${id}`);
  return response.data;
}

export async function update(pet: PetDTO) {
  const response = await axios.put(
    `${BASE_URL}/pets/${pet.id}`,
    pet
  );
  return response.data;
}



