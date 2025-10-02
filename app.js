document.getElementById("saida").innerHTML = `
Multiplicação dos numeros:
<input type= "number" id="numero1"/> X
<input type= "number" id="numero2"/> = <span id="res"></span>
<button onclick="mult()">Multplicador</button>

`;
function mult(){
    let n1 = parseInt(document.getElementById("numero1").value);
    let n2 = parseInt(document.getElementById("numero2").value);
    let resposta = n1*n2;
    domcumet.getElementById("res").innerHTML = resposta;
}
