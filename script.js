const screen = document.getElementById("screen");
const history = document.getElementById("history");

let degreeMode = true;

function append(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
    history.innerText = "";
}

function deleteLast(){
    screen.value = screen.value.slice(0,-1);
}

function toggleMode(){
    degreeMode = !degreeMode;

    const btn = document.querySelector(".gray:nth-child(3)");
    btn.innerText = degreeMode ? "DEG" : "RAD";
}

function square(){
    if(screen.value==="") return;
    screen.value = `(${screen.value})^2`;
}

function cube(){
    if(screen.value==="") return;
    screen.value = `(${screen.value})^3`;
}

function inverse(){
    if(screen.value==="") return;
    screen.value = `1/(${screen.value})`;
}

function factorial(){

    try{

        let n = math.evaluate(screen.value);

        if(n<0 || !Number.isInteger(n)){
            screen.value="Error";
            return;
        }

        let ans=1;

        for(let i=2;i<=n;i++){
            ans*=i;
        }

        history.innerText = screen.value + "!";
        screen.value = ans;

    }

    catch{

        screen.value="Error";

    }

}

function preprocess(exp){

    exp = exp.replace(/÷/g,"/");
    exp = exp.replace(/×/g,"*");

    exp = exp.replace(/\bpi\b/g,"pi");
    exp = exp.replace(/\be\b/g,"e");

    if(degreeMode){

        exp = exp.replace(/sin\((.*?)\)/g,
        (_,x)=>`sin(${x} deg)`);

        exp = exp.replace(/cos\((.*?)\)/g,
        (_,x)=>`cos(${x} deg)`);

        exp = exp.replace(/tan\((.*?)\)/g,
        (_,x)=>`tan(${x} deg)`);

    }

    exp = exp.replace(/ln\(/g,"log(");

    return exp;

}

function calculate(){

    try{

        let expression = screen.value;

        history.innerText = expression;

        expression = preprocess(expression);

        let result = math.evaluate(expression);

        if(typeof result==="number"){

            result = Number(result.toFixed(10));

        }

        screen.value = result;

    }

    catch{

        screen.value = "Error";

    }

}

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if("0123456789+-*/().%^".includes(key)){

        screen.value += key;

    }

    else if(key==="Enter"){

        e.preventDefault();

        calculate();

    }

    else if(key==="Backspace"){

        deleteLast();

    }

    else if(key==="Escape"){

        clearScreen();

    }

});