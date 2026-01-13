 let totalDespesas = 0;

    function atualizarResultado() {
        const salario = Number(document.getElementById("salario").value);
        const saldo = salario - totalDespesas;

        document.getElementById("resultado").innerHTML = `
            Total de despesas: R$ ${totalDespesas.toFixed(2)} <br>
            Saldo restante: R$ ${saldo.toFixed(2)}
        `;
    }

    function adicionarDespesa() {
        const nome = document.getElementById("nomeDespesa").value;
        const valor = Number(document.getElementById("valorDespesa").value);

        if (!nome || valor <= 0) {
            alert("Preencha corretamente a despesa.");
            return;
        }

        totalDespesas += valor;

        const lista = document.getElementById("listaDespesas");
        const item = document.createElement("li");

        item.innerHTML = `
            <div class="despesa-info">
                <span>${nome}</span>
                <span>R$ ${valor.toFixed(2)}</span>
            </div>
            <span class="remover">✖</span>
        `;

        item.querySelector(".remover").onclick = function () {
            totalDespesas -= valor;
            item.remove();
            atualizarResultado();
        };

        lista.appendChild(item);

        atualizarResultado();

        document.getElementById("nomeDespesa").value = "";
        document.getElementById("valorDespesa").value = "";
    }