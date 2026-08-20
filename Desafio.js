function calcularMedia(nota1, nota2) {
    return (nota1 + nota2) / 2;
}

function verificarSituacao(media) {
    if (media >= 7) {
        return 'Aprovado';
    } else if (media >= 5) {
        return 'Recuperação';
    } else {
        return 'Reprovado';
    }
}

function mostrarResultado(nome, media, situacao) {
    console.log('Aluno: ' + nome);
    console.log('Média: ' + media);
    console.log('Situação: ' + situacao);
}

//aluno 1

let nome1 = 'João';
let nota1_1 = 8;
let nota1_2 = 6;

let media1 = calcularMedia(nota1_1, nota1_2);
let situacao1 = verificarSituacao(media1);

mostrarResultado(nome1, media1, situacao1);

//aluno 2

let nome2 = 'Maria';
let nota2_1 = 5;
let nota2_2 = 6;

let media2 = calcularMedia(nota2_1, nota2_2);
let situacao2 = verificarSituacao(media2);

mostrarResultado(nome2, media2, situacao2);

//aluno 3

let nome3 = 'Pedro';
let nota3_1 = 4;
let nota3_2 = 3;

let media3 = calcularMedia(nota3_1, nota3_2);
let situacao3 = verificarSituacao(media3);

mostrarResultado(nome3, media3, situacao3);
