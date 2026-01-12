// Exemplo simples: alerta ao clicar em um link
document.querySelectorAll('.btn-custom').forEach(btn => {
  btn.addEventListener('click', () => {
    console.log(`Redirecionando para: ${btn.textContent}`);
  });
});
