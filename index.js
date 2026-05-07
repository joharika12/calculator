var a=0,b=0,op=0
function display(a){
    document.getElementById("display").value += a;
}
function operation(o){
    a=Number(document.getElementById("display").value);
    op=o;
    document.getElementById("display").value="";

}
function calculate()
{
    b=Number(document.getElementById("display").value);
    switch(op)
    {
        case '+': document.getElementById("display").value=a+b
                break;
        case '-': document.getElementById("display").value=a-b
                break;
        case '/': document.getElementById("display").value=a/b
                break;
        case '%': document.getElementById("display").value=a%b
                break;
        case '*': document.getElementById("display").value=a*b
                break;

    }
}
