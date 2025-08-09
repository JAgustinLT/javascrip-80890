
// defino las funciones flechas para cada operacion matematica
const suma = (num1, num2) =>{
    console.log(`El resultado de la suma es ${num1+num2}`)
}
const resta = (num1, num2) =>{
    console.log(`El resultado de la resta es ${num1-num2}`)
}
const multiplicacion = (num1, num2) =>{
    console.log(`El resultado de la multiplicacion es ${num1*num2}`)
}
const division = (num1, num2) =>{
    console.log(`El resultado de la division es ${num1/num2}`)
}

// con un prompt pregunto al usuario que tipo de operacion quiere realizar
let operacion = parseInt(prompt(`ingrese el numero de la operacion a realizar:
                                            1. suma
                                            2. resta
                                            3. multiplicacion
                                            4. division`));

// uso la condicion if por si el usuario elige una opcion que no corresponde a ninguna de las funciones
if (operacion > 0 && operacion < 5){

// defino las variables que seran usadas para realizar la operacion elegida
let num1 = parseFloat(prompt("ingrese el primer numero: "));
let num2 = parseFloat(prompt("ingrese el segundo numero: "));

// uso switch para direccionar la opcion con la funcion elegida
switch (operacion){
    case 1:
        suma (num1,num2);
        break;
    case 2:
        resta (num1, num2);
        break;
    case 3:
        multiplicacion (num1, num2);
        break;
    // condiciono en el caso de la division que no se puede dividir en 0
    case 4:
        if (num2 === 0){
            console.log("no se puede dividir en cero");}
        else{
        division (num1, num2);}
        break;
    
}}

else{
    alert("Elegiste una opcion incorrecta")
}


                                