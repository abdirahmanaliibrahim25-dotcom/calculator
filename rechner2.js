function display(button) {
    document.getElementById("ordnung").innerHTML  += button;

}
function ergebnis() {
    let container = document.getElementById("ordnung");
    let ergebnis = eval(container.innerHTML);
    container.innerHTML = ergebnis;
}
function clearScreen() {
     let container = document.getElementById("ordnung");
     if (container.innerHTML.endsWith(" ")) {
        container.innerHTML = container.innerHTML.slice(0, -3);
     }
        else{
     container.innerHTML = container.innerHTML.slice(0, -1);
    }
}

