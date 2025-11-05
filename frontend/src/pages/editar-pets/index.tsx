/* eslint-disable @typescript-eslint/no-unused-vars */
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { PetDTO } from "../../models/pet";
import { findById, update } from "../../service/pet-service";
import axios from "axios";

type FormData = {
  nome: string;
  tipo: string;
  cor: string;
};

export default function EditarPet() {
  const { petId } = useParams();

  const [pet, setPet] = useState<PetDTO>();

  const [error, setError] = useState<string | null>(null);

  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormData>({ nome: "", tipo: "", cor: "" });

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchCategoriaData() {
      if (petId) {
        try {
          const data = await findById(Number(petId));
          setPet(data);
          setFormData({ nome: data.nome, tipo: data.tipo, cor: data.cor });
        } catch (error: unknown) {
          let msg = "Erro ao excluir pet";
          if (axios.isAxiosError(error) && error.response) {
            msg = error.response.data.error || msg;
          }
          setError(msg);
          setTimeout(() => setError(null), 4000);
          navigate("/");
        }
      }
    }
    fetchCategoriaData();
  }, [petId, navigate]);

  function handleFormChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const requestBody = {
        nome: formData.nome,
        tipo: formData.tipo,
        cor: formData.cor,
      } as PetDTO;

      if (petId) {
        requestBody.id = Number(petId);
      }

      await update(requestBody);
      setSuccess("Pet atualizado com sucesso.");
      setTimeout(() => navigate("/"), 3000);
    } catch (error: unknown) {
      let msg = "Erro ao carregar pets.";

      if (axios.isAxiosError(error) && error.response && error.response.data) {
        if (
          error.response.data.errors &&
          Array.isArray(error.response.data.errors)
        ) {
          const errorMessages = error.response.data.errors
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            .map((e: any) => e.message)
            .join(", ");
          msg = `Dados inválidos: ${errorMessages}. Tente novamente.`;
        } else {
          msg = error.response.data.error || msg;
        }
      }
      setError(msg);
      setTimeout(() => setError(null), 3000);
    }
  }

  return (
    <Box sx={{ mt: 2, p: 4 }}>
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Typography variant="h4" component="h1">
        Editar Categoria
      </Typography>

      <Box component="form" noValidate sx={{ mt: 2 }} onSubmit={handleSubmit}>
        <TextField
          id="nome"
          name="nome"
          label="Nome do Pet"
          value={formData.nome}
          onChange={handleFormChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="tipo"
          name="tipo"
          label="Tipo do pet"
          value={formData.tipo}
          onChange={handleFormChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />
        <TextField
          id="cor"
          name="cor"
          label="Cor do pet"
          value={formData.cor}
          onChange={handleFormChange}
          variant="outlined"
          fullWidth
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => navigate("/")}
          >
            Cancelar
          </Button>
          <Button variant="outlined" color="primary" type="submit">
            Salvar
          </Button>
        </Box>
      </Box>
    </Box>
  );
}