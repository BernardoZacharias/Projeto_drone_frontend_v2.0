const API_URL = "http://localhost:3000/api";

export async function iniciarLeitura() {
  const response = await fetch(`${API_URL}/leitura/iniciar`, {
    method: "POST"
  });

  return response.json();
}

export async function pararLeitura() {
  const response = await fetch(`${API_URL}/leitura/parar`, {
    method: "POST"
  });

  return response.json();
}

export async function listarLeituras() {
  const response = await fetch(`${API_URL}/leituras`);
  return response.json();
}