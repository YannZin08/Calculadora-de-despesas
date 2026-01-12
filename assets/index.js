let totalDespesas = 0;

function adicionarDespesa() {
    const nome = document.getElementById("nomeDespesa").value;
    const valor = Number(document.getElementById("valorDespesa").value);
    const salario = Number(document.getElementById("salario").value);

    if (nome === "" || valor <= 0) {
        alert("Preencha corretamente a despesa.");
        return;
    }

    totalDespesas += valor;

    const lista = document.getElementById("listaDespesas");
    const item = document.createElement("li");

    item.innerHTML = `
            <span>${nome}</span>
            <span>R$ ${valor.toFixed(2)}</span>
        `;

    lista.appendChild(item);

    const saldo = salario - totalDespesas;

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `
            Total de despesas: R$ ${totalDespesas.toFixed(2)} <br>
            Saldo restante: R$ ${saldo.toFixed(2)}
        `;

    document.getElementById("nomeDespesa").value = "";
    document.getElementById("valorDespesa").value = "";
}
