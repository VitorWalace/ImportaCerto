// Função principal de cálculo
function calcularImpostosImportacao(valorProdutosUsd, valorFreteUsd, cotacaoDolar) {
    // Passo 1: Calcular o Valor Aduaneiro
    const valorAduaneiroUsd = valorProdutosUsd + valorFreteUsd;
    const valorAduaneiroBrl = valorAduaneiroUsd * cotacaoDolar;
    
    // Passo 2: Definir alíquotas e constantes
    const aliquotaIcms = 0.17; // 17%
    const descontoIiUsd = 20.00;
    const descontoIiBrl = descontoIiUsd * cotacaoDolar;
    
    // Passo 3: Calcular Imposto de Importação (II)
    let impostoImportacaoBrl;
    let regraAplicada;
    let aliquotaII;
    
    if (valorAduaneiroUsd <= 50.00) {
        // Regra para compras até $50
        impostoImportacaoBrl = valorAduaneiroBrl * 0.20;
        regraAplicada = "Compras até US$ 50,00";
        aliquotaII = "20%";
    } else {
        // Regra para compras acima de $50
        const impostoCalculado = valorAduaneiroBrl * 0.60;
        impostoImportacaoBrl = Math.max(0, impostoCalculado - descontoIiBrl);
        regraAplicada = "Compras de US$ 50,01 a US$ 3.000,00";
        aliquotaII = "60% (com desconto de US$ 20,00)";
    }

    // Passo 4: Calcular ICMS (cálculo "por dentro")
    const baseDeCalculoIcms = (valorAduaneiroBrl + impostoImportacaoBrl) / (1 - aliquotaIcms);
    const valorIcmsBrl = baseDeCalculoIcms * aliquotaIcms;
    
    // Passo 5: Calcular Totais
    const totalImpostosBrl = impostoImportacaoBrl + valorIcmsBrl;
    const valorFinalBrl = valorAduaneiroBrl + totalImpostosBrl;
    
    // Retornar resultados
    return {
        valorAduaneiroUsd: valorAduaneiroUsd,
        valorAduaneiroBrl: valorAduaneiroBrl,
        regraAplicada: regraAplicada,
        aliquotaII: aliquotaII,
        impostoImportacaoBrl: impostoImportacaoBrl,
        valorIcmsBrl: valorIcmsBrl,
        totalImpostosBrl: totalImpostosBrl,
        valorFinalBrl: valorFinalBrl
    };
}

// Função para formatar valores em moeda
function formatarMoeda(valor, moeda = 'BRL') {
    if (moeda === 'USD') {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(valor);
    } else {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(valor);
    }
}

// Função para validar os inputs
function validarInputs(valorProdutos, valorFrete, cotacao) {
    const erros = [];
    
    if (isNaN(valorProdutos) || valorProdutos < 0) {
        erros.push('Valor dos produtos deve ser um número positivo');
    }
    
    if (isNaN(valorFrete) || valorFrete < 0) {
        erros.push('Valor do frete deve ser um número positivo');
    }
    
    if (isNaN(cotacao) || cotacao <= 0) {
        erros.push('Cotação do dólar deve ser um número positivo');
    }
    
    if (valorProdutos + valorFrete > 3000) {
        erros.push('Esta calculadora é válida apenas para compras até US$ 3.000');
    }
    
    return erros;
}

// Função para mostrar mensagens de erro
function mostrarErros(erros) {
    // Remove mensagens de erro existentes
    const errosAnteriores = document.querySelectorAll('.mensagem-erro');
    errosAnteriores.forEach(erro => erro.remove());
    
    if (erros.length > 0) {
        const containerErros = document.createElement('div');
        containerErros.className = 'mensagem-erro';
        containerErros.style.cssText = `
            background: #fed7d7;
            border: 1px solid #f56565;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            color: #c53030;
        `;
        
        const titulo = document.createElement('p');
        titulo.style.fontWeight = 'bold';
        titulo.textContent = 'Por favor, corrija os seguintes erros:';
        containerErros.appendChild(titulo);
        
        const lista = document.createElement('ul');
        lista.style.marginTop = '10px';
        erros.forEach(erro => {
            const item = document.createElement('li');
            item.textContent = erro;
            lista.appendChild(item);
        });
        containerErros.appendChild(lista);
        
        const form = document.querySelector('.calculator-form');
        form.appendChild(containerErros);
        
        // Rola para a mensagem de erro
        containerErros.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        return true; // Há erros
    }
    
    return false; // Não há erros
}

// Função principal que é chamada pelo botão
function calcularCustoFinal() {
    // Obter valores dos inputs
    const valorProdutos = parseFloat(document.getElementById('valor-produtos').value) || 0;
    const valorFrete = parseFloat(document.getElementById('valor-frete').value) || 0;
    const cotacao = parseFloat(document.getElementById('cotacao-dolar').value) || 0;
    
    // Validar inputs
    const erros = validarInputs(valorProdutos, valorFrete, cotacao);
    
    if (mostrarErros(erros)) {
        // Se há erros, não continua
        document.getElementById('resultado').style.display = 'none';
        return;
    }
    
    // Calcular impostos
    const resultado = calcularImpostosImportacao(valorProdutos, valorFrete, cotacao);
    
    // Exibir resultados
    exibirResultados(resultado);
    
    // Mostrar seção de resultados
    const sectionResultado = document.getElementById('resultado');
    sectionResultado.style.display = 'block';
    
    // Rolar suavemente para o resultado
    setTimeout(() => {
        sectionResultado.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Função para exibir os resultados na tela
function exibirResultados(resultado) {
    // Valor Aduaneiro
    document.getElementById('valor-aduaneiro-display').innerHTML = `
        ${formatarMoeda(resultado.valorAduaneiroUsd, 'USD')} | ${formatarMoeda(resultado.valorAduaneiroBrl)}
    `;
    
    // Imposto de Importação
    document.getElementById('imposto-importacao').innerHTML = `
        <strong>${formatarMoeda(resultado.impostoImportacaoBrl)}</strong><br>
        <small style="color: #718096;">(${resultado.aliquotaII})</small>
    `;
    
    // ICMS
    document.getElementById('icms').innerHTML = `
        <strong>${formatarMoeda(resultado.valorIcmsBrl)}</strong>
    `;
    
    // Total de Impostos
    document.getElementById('total-impostos').innerHTML = `
        <strong>${formatarMoeda(resultado.totalImpostosBrl)}</strong>
    `;
    
    // Valor Final
    document.getElementById('valor-final').textContent = formatarMoeda(resultado.valorFinalBrl);
    
    // Regra Aplicada
    document.getElementById('regra').textContent = resultado.regraAplicada;
}

// Função para permitir cálculo ao pressionar Enter
function adicionarEventosEnter() {
    const inputs = ['valor-produtos', 'valor-frete', 'cotacao-dolar'];
    
    inputs.forEach(inputId => {
        document.getElementById(inputId).addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                calcularCustoFinal();
            }
        });
    });
}

// Função para buscar cotação do dólar (para futuras versões)
async function buscarCotacaoDolar() {
    try {
        // Esta é uma implementação futura - por enquanto usa valor fixo
        // const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        // const data = await response.json();
        // return data.rates.BRL;
        
        return 5.42; // Valor padrão
    } catch (error) {
        console.error('Erro ao buscar cotação:', error);
        return 5.42; // Valor padrão em caso de erro
    }
}

// Inicialização quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    // Adicionar eventos de Enter nos inputs
    adicionarEventosEnter();
    
    // Focar no primeiro input
    document.getElementById('valor-produtos').focus();
    
    // Buscar cotação atual (futura implementação)
    // buscarCotacaoDolar().then(cotacao => {
    //     document.getElementById('cotacao-dolar').value = cotacao.toFixed(2);
    // });
});

// Função para limpar campos (utility)
function limparCalculadora() {
    document.getElementById('valor-produtos').value = '';
    document.getElementById('valor-frete').value = '';
    document.getElementById('cotacao-dolar').value = '5.42';
    document.getElementById('resultado').style.display = 'none';
    
    // Remove mensagens de erro
    const erros = document.querySelectorAll('.mensagem-erro');
    erros.forEach(erro => erro.remove());
    
    // Focar no primeiro input
    document.getElementById('valor-produtos').focus();
}

// Exemplo de uso da calculadora (para testes no console)
function exemploUso() {
    console.log('=== Teste 1: Compra de US$ 50 ===');
    const teste1 = calcularImpostosImportacao(45, 5, 5.42);
    console.log('Valor final:', formatarMoeda(teste1.valorFinalBrl));
    
    console.log('\n=== Teste 2: Compra de US$ 90 ===');
    const teste2 = calcularImpostosImportacao(80, 10, 5.42);
    console.log('Valor final:', formatarMoeda(teste2.valorFinalBrl));
}
