function add(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 + num2;
    document.getElementById("result").value = res;
}

function sub(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 - num2;
    document.getElementById("result").value = res;
}

function mul(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 * num2;
    document.getElementById("result").value = res;
}

function div(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = num1 / num2;
    document.getElementById("result").value = res;
}

function power(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let res = Math.pow(num1, num2);
    document.getElementById("result").value = res;
}

function clearCalc(){
    let nullable = "";
    document.getElementById("num1").value = nullable;
    document.getElementById("num2").value = nullable;
    document.getElementById("result").value = nullable;
}