function calcularTotal() {
  const inputs = document.querySelectorAll('input[type="number"]');
  let total = 0;

  inputs.forEach(input => {
    const preco = parseFloat(input.getAttribute('data-preco'));
    const quantidade = parseInt(input.value);
    if (!isNaN(quantidade) && quantidade > 0) {
      total += preco * quantidade;
    }
  });

  document.getElementById('resultado').textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
}
