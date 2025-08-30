let contador = 0;

function clicked() {
    contador++;
    const number = document.getElementById("number");
    number.innerText = `Você clicou ${contador} ${contador === 1 ? 'vez': 'vezes'}`;
    console.log(contador);
}