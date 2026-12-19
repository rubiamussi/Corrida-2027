// Contagem regressiva para a primeira corrida: sábado, 02/01/2027.
(function () {
  var el = document.getElementById("contagem");
  if (!el) return;

  var alvo = new Date(2027, 0, 2); // 2 de janeiro de 2027 (mês 0-based)
  var hoje = new Date();
  var inicioHoje = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  var dias = Math.round((alvo - inicioHoje) / 86400000);

  if (dias > 1) {
    el.textContent = "Faltam " + dias + " dias para a primeira corrida.";
  } else if (dias === 1) {
    el.textContent = "Falta 1 dia para a primeira corrida.";
  } else if (dias === 0) {
    el.textContent = "É hoje: a primeira corrida da volta. Boa corrida, Rúbia!";
  } else {
    el.textContent = "A jornada já começou — rumo aos 10 km e aos 21,1 km.";
  }
})();
