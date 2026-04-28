const { spawn } = require("child_process");
const path = require("path");

let processoPython = null;
let leituraAtiva = false;

exports.iniciarLeitura = () => {
  if (leituraAtiva) {
    return { sucesso: false, mensagem: "Leitura já está em execução" };
  }

  const caminhoPython = path.join(__dirname, "../../../vision-python/src/main.py");

  processoPython = spawn("py", [caminhoPython], {
    shell: true
  });

  leituraAtiva = true;

  processoPython.stdout.on("data", (data) => {
    console.log(`PYTHON: ${data}`);
  });

  processoPython.stderr.on("data", (data) => {
    console.error(`ERRO PYTHON: ${data}`);
  });

  processoPython.on("close", () => {
    leituraAtiva = false;
    processoPython = null;
    console.log("Processo Python encerrado.");
  });

  return { sucesso: true, mensagem: "Leitura iniciada com sucesso" };
};

exports.pararLeitura = () => {
  if (!processoPython) {
    return { sucesso: false, mensagem: "Nenhuma leitura em execução" };
  }

  processoPython.kill();
  leituraAtiva = false;
  processoPython = null;

  return { sucesso: true, mensagem: "Leitura encerrada com sucesso" };
};

exports.statusLeitura = () => {
  return {
    sucesso: true,
    ativa: leituraAtiva
  };
};