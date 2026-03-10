let n1 = 10;
let n2 = 5;
let calcular = "-";

switch (calcular) {
 case "+":
    console.log("resultado" , n1 + n2);
    break;

    case "-":
        console.log("resultado" , n1 - n2);
        break;

        case "*":
            console.log("resultado" , n1 * n2);
            break;

            case "/":
            console.log("resultado" , n1 / n2);
            break;

     default:
        console.log("Operação não suportada!");
        break;
}