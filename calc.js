let display = document.getElementById("display");
let operator = "";
let firstnum = "";
let secondnum = "";

function appendvalue(value){
    if(['+','-','*','/'].includes(value)){
        operator = value;
        firstnum = display.value;
        display.value = "";
    }
    else{
        display.value +=value;
    }
}

function calculate(){
    secondnum = display.value;

    let a = parseFloat(firstnum);
    let b = parseFloat(secondnum);

    switch(operator){
        case'+':result = a+b ;break;
        case'-':result = a-b ;break;
        case'*':result = a*b ;break;
        case '/':result = b !=0 ? a/b:"error";break;
    }
    display.value = result;
}

function del(){
      display.value = display.value.slice(0,-1);
}

function cleardisplay(){
    display.value = "";
}