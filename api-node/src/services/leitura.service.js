let leituras = [];

exports.criar = async (dados) => {
  const novaLeitura = {
    id: leituras.length + 1,
    codigo_qr: dados.codigo_qr,
    local_lido: dados.local_lido,
    status: dados.status || "lido",
    timestamp: dados.timestamp || new Date().toISOString()
  };

  leituras.push(novaLeitura);
  return novaLeitura;
};

exports.listar = async () => {
  return leituras;
};