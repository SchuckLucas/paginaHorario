const div_dias = document.querySelector(".dias");
const div_novo_dia = document.querySelector(".criar_dia");
const botao_novo_dia = document.getElementById("bt_criar_dia");

let dias = [];

botao_novo_dia.addEventListener("click", function () {
  novoDia();
});

function criarElemento(tag, className, idName) {
  const elemento = document.createElement(tag);
  elemento.className = className;
  if (idName) {
    elemento.id = idName;
  }

  return elemento;
}

function novoDia() {
  const dia = new Dia([], criarElemento("div", "dia", null));
  const input_nome = criarElemento("input", "inputs_nome", null);
  const botao = criarElemento("button", "bts_finalizar", null);
  const div_nome = criarElemento("div", "div_nome_dia", null);

  input_nome.placeholder = "Nome do Dia";
  botao.append("Confirmar");

  div_nome.appendChild(input_nome);
  div_nome.appendChild(botao);
  dia.elemento.appendChild(div_nome);

  dias.push(dia.elemento);

  div_dias.appendChild(dia.elemento);

  if (dias.length == 5) {
    div_novo_dia.remove();
  } else {
    div_dias.appendChild(div_novo_dia);
  }

  botao.addEventListener("click", function () {
    if (input_nome.value) {
      const titulo = criarElemento("p", "titulos_dias", null);
      const bt_novaMateria = criarElemento("button", "bts_nova_materia", null);
      const div_materias = criarElemento("div", "materias", null);

      bt_novaMateria.append("new");
      titulo.append(input_nome.value);
      div_materias.appendChild(bt_novaMateria);
      dia.elemento.appendChild(titulo);
      dia.elemento.appendChild(div_materias);

      div_nome.remove();
      sistemaMaterias(bt_novaMateria, dia, div_materias);
    }
  });
}

function sistemaMaterias(botao, dia, div_materias) {
  botao.addEventListener("click", function () {
    const materia = criarElemento("input", "materia", null);

    div_materias.appendChild(materia);
    dia.materias.push(materia);

    if (dia.materias.length == 5) {
      botao.remove();
    } else {
      div_materias.appendChild(botao);
    }
  });
}

function Dia(materias, elemento) {
  this.materias = materias;
  this.elemento = elemento;
}
