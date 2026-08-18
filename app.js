class Despesa {
    constructor(tipo, descricao, valor, status) {
        this.tipo = tipo;
        this.descricao = descricao;
        this.valor = valor;
        this.status = status;
    }

    validarDados() {
        for (let i in this) {
            if (this[i] == undefined || this[i] == '' || this[i] == null) {
                return false;
            }
        }
        return true;
    }
}

class BdDespesa {
    constructor() {
        let id = localStorage.getItem('id_despesa');

        if (id === null) {
            localStorage.setItem('id_despesa', 0);
        }
    }

    getProximoId() {
        let proximoId = localStorage.getItem('id_despesa');
        return parseInt(proximoId) + 1;
    }

    gravar(d) {
        let id = this.getProximoId();
        localStorage.setItem('despesa_' + id, JSON.stringify(d));
        localStorage.setItem('id_despesa', id);
    }

    recuperarTodosRegistros() {
        let despesas = Array();
        let id = localStorage.getItem('id_despesa');

        for (let i = 1; i <= id; i++) {
            let despesa = JSON.parse(localStorage.getItem('despesa_' + i));

            if (despesa === null) {
                continue;
            }

            despesa.id = i;
            despesas.push(despesa);
        }

        return despesas;
    }

    remover(id) {
        localStorage.removeItem('despesa_' + id);
    }

    atualizarStatus(id) {
        let despesas = Array();
        let id = localStorage.getItem('id_despesa');

        for (let i = 1; i <= id; i++) {
            let despesa = JSON.parse(localStorage.getItem('despesa_' + i));

            if (despesa === null) {
                continue;
            }

            if (despesa.id == id) {
                despesa.status = 2;
            }

            despesa.id = i;
            despesas.push(despesa);
        }

        return despesas;
    }


}

let bdDespesa = new BdDespesa();

function mostrarTipoDespesa(tipo) {
    switch (tipo) {
        case '1':
            return 'Alimentação';
        case '2':
            return 'Educação';
        case '3':
            return 'Lazer';
        case '4':
            return 'Saúde';
        case '5':
            return 'Transporte';
        case '6':
            return 'Moradia';
        default:
            return tipo;
    }
}

function mostrarStatusComprado(status) {
    if (status == 1) return 'Não Comprado';
    else return 'Comprado';
}

function cadastrarDespesa() {
    let tipo = document.getElementById('tipo_despesa').value;
    let descricao = document.getElementById('descricao_despesa').value;
    let valor = document.getElementById('valor_despesa').value;
    let status = 1;

    let despesa = new Despesa(tipo, descricao, valor, status);

    if (despesa.validarDados()) {
        bdDespesa.gravar(despesa);

        document.getElementById('modal_despesa_titulo').innerHTML = 'Sucesso';
        document.getElementById('modal_despesa_conteudo').innerHTML = 'Despesa cadastrada com sucesso!';
        document.getElementById('modal_despesa_btn').innerHTML = 'Voltar';
        document.getElementById('modal_despesa_titulo_div').className = 'modal-header text-success';

        $('#modalRegistraDespesa').modal('show');
    } else {
        document.getElementById('modal_despesa_titulo').innerHTML = 'Erro';
        document.getElementById('modal_despesa_conteudo').innerHTML = 'Todos os campos da despesa devem ser preenchidos!';
        document.getElementById('modal_despesa_btn').innerHTML = 'Voltar';
        document.getElementById('modal_despesa_titulo_div').className = 'modal-header text-danger';

        $('#modalRegistraDespesa').modal('show');
    }
}

function atualizarConsulta() {
    let listaDespesas = document.getElementById('listaDespesas');

    if (listaDespesas == null) {
        return;
    }

    let despesas = bdDespesa.recuperarTodosRegistros();

    let tipoDespesa = document.getElementById('tipo_despesa').value;
    let descricaoDespesa = document.getElementById('descricao_despesa').value;
    let valorDespesa = document.getElementById('valor_despesa').value;
    let statusDespesa = document.getElementById('status_despesa').value;

    if (tipoDespesa != '') {
        despesas = despesas.filter(d => d.tipo == tipoDespesa);
    }

    if (descricaoDespesa != '') {
        despesas = despesas.filter(d => d.descricao == descricaoDespesa);
    }

    if (valorDespesa != '') {
        despesas = despesas.filter(d => parseFloat(d.valor) == parseFloat(valorDespesa));
    }

    if (statusDespesa !== '') {
        despesas = despesas.filter(d => d.status == statusDespesa);
    }

    listaDespesas.innerHTML = '';

    let totalDespesas = 0;

    despesas.forEach(function(d) {
        let linha = listaDespesas.insertRow();

        linha.insertCell(0).innerHTML = mostrarTipoDespesa(d.tipo);
        linha.insertCell(1).innerHTML = d.descricao;
        linha.insertCell(2).innerHTML = d.valor;
        linha.insertCell(3).innerHTML = mostrarStatusComprado(d.status);
        linha.insertCell(4).innerHTML = `<button class="btn btn-danger" onclick="marcarComprado(${d.id})">Marcar como Comprado</button>`;
        linha.insertCell(5).innerHTML = `<button class="btn btn-danger" onclick="removerDespesa(${d.id})">Excluir</button>`;

        totalDespesas += parseFloat(d.valor);
    });

    document.getElementById('totalValor').innerHTML = totalDespesas;
}

function limparFiltrosDespesa() {
    document.getElementById('tipo_despesa').value = '';
    document.getElementById('descricao_despesa').value = '';
    document.getElementById('valor_despesa').value = '';
    document.getElementById('status_despesa').value = '';

    atualizarConsulta();
}

function carregaListaDespesas() {
    atualizarConsulta();
}

function pesquisarDespesa() {
    atualizarConsulta();
}

function removerDespesa(id) {
    bdDespesa.remover(id);
    alert('Despesa removida com sucesso!');
    atualizarConsulta();
}

function marcarComprado(id)  {
    bdDespesa.atualizarStatus(id);
    alert('Status atualizado com sucesso!');
    atualizarConsulta();
}