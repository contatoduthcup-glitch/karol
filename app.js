const btnSim = document.getElementById('btnSim');
const btnNao = document.getElementById('btnNao');
const comemoracao = document.getElementById('comemoracao');

// Botao Sim
btnSim.addEventListener('click', () => {
  comemoracao.classList.remove('escondido');
  comemoracao.scrollIntoView({ behavior: 'smooth', block: 'center' });
  btnSim.disabled = true;
  btnSim.textContent = 'Sim ❤️';
  btnNao.style.display = 'none';
});

