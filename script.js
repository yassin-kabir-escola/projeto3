function numero() {
    const num = parseInt(document.getElementById("num").value);
    const p = document.getElementById("dia");

    let valido = num >= 1 && num <= 7 ? true : false;

    if (valido) {
        var dia;
        switch (num) {
            case 1:
                dia = "Domingo"
                break;
            case 2:
                dia = "Segunda-Feira"
                break;
            case 3:
                dia = "Terça-Feira"
                break;
            case 4:
                dia = "Quarta-Feira"
                break;
            case 5:
                dia = "Quinta-Feira"
                break;
            case 6:
                dia = "Sexta-Feira"
                break;
            case 7:
                dia = "Sábado"
                break;
            default:
                break;
        }
        p.textContent = dia;
    } else {
        p.textContent = "Inválido";
        alert("Por favor digite um número entre 1 e 7");
    }
}