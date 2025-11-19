const nome=document.getElementById('nome')
// console.log(nome)

const peso=document.getElementById('peso')
// console.log(peso)


const altura=document.getElementById('altura')
// console.log(altura)

const result=document.getElementById('resultado')
console.log(result)

document.getElementById('imcform').addEventListener('submit',function(event){
    event.preventDefault()
    console.log("Form foi enviado!");
    let n = nome.value;
    let p = peso.value;
    let a = altura.value;
    console.log(n,p,a);
    let imc = p/(a*a);
    imc = imc.toFixed(2);
    console.log(imc);
    let resultado = `${n} seu IMC é ${imc}`;
    result.innerHTML = resultado;
});