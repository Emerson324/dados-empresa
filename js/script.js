document.getElementById("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const cnpj = document.getElementById("cnpj").value.replace(/\D/g, "");
  if (!cnpj) return alert("Digite um CNPJ válido!");

  try {
    const resp = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`);
    const data = await resp.json();

    const resultado = document.getElementById("resultado");
    const infoCadastrais = document.getElementById("info-cadastrais");
    const infoTributarias = document.getElementById("info-tributarias");
    const infoSocios = document.getElementById("info-socios");

    resultado.classList.remove("d-none");

    if (resp.status !== 200) {
      infoCadastrais.innerHTML = `<p style="color:red;">Erro: ${data.message || "CNPJ inválido"}</p>`;
      infoTributarias.innerHTML = "";
      infoSocios.innerHTML = "";
      return;
    }

    // 📌 INFORMAÇÕES CADASTRAIS
    infoCadastrais.innerHTML = `
      <p><strong>Razão Social:</strong> ${data.razao_social}</p>
      <p><strong>Nome Fantasia:</strong> ${data.nome_fantasia || "Não informado"}</p>
      <p><strong>CNPJ:</strong> ${data.cnpj}</p>
      <p><strong>Situação Cadastral:</strong> ${data.descricao_situacao_cadastral}</p>
      <p><strong>Data Abertura:</strong> ${data.data_inicio_atividade}</p>
      <p><strong>Natureza Jurídica:</strong> ${data.natureza_juridica}</p>
      <p><strong>Porte:</strong> ${data.porte}</p>
      <p><strong>Capital Social:</strong> R$ ${data.capital_social}</p>
      <p><strong>Telefone:</strong> ${data.ddd_telefone_1 || "Não informado"}</p>
      <p><strong>CNAE Principal:</strong> ${data.cnae_fiscal} - ${data.cnae_fiscal_descricao}</p>
      <p><strong>CNAEs Secundários:</strong> ${
        data.cnaes_secundarios && data.cnaes_secundarios.length > 0
          ? data.cnaes_secundarios.map(c => `${c.codigo} - ${c.descricao}`).join(", ")
          : "Nenhum"
      }</p>
    `;

    // 💰 INFORMAÇÕES TRIBUTÁRIAS
    infoTributarias.innerHTML = `
      <p><strong>Optante Simples:</strong> ${data.opcao_pelo_simples ? "Sim" : "Não"}</p>
      <p><strong>Data Opção Simples:</strong> ${data.data_opcao_pelo_simples || "Não informado"}</p>
      <p><strong>Data Exclusão Simples:</strong> ${data.data_exclusao_do_simples || "Não informado"}</p>
      <p><strong>Optante MEI:</strong> ${data.opcao_pelo_mei ? "Sim" : "Não"}</p>
      <p><strong>Regime Tributário:</strong> ${
        data.regime_tributario && data.regime_tributario.length > 0
          ? data.regime_tributario.join(", ")
          : "Não informado"
      }</p>
    `;

    // 👥 QUADRO SOCIETÁRIO
    infoSocios.innerHTML = data.qsa && data.qsa.length > 0
      ? data.qsa.map(s => `<p>- ${s.nome_socio} (${s.qualificacao_socio})</p>`).join("")
      : "<p>Nenhum sócio encontrado.</p>";

  } catch (error) {
    alert("Erro ao consultar a API. Tente novamente mais tarde.");
    console.error(error);
  }
});