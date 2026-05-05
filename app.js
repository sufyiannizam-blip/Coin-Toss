function tossCoin() {

    var num = Math.floor(Math.random() * 2) + 1;

    var result;

    if (num === 1) {
        result = "Tails";
    } else {
        result = "Heads";
    }

    document.getElementById("result").innerHTML =
        num + "<br>Random coin value: " + result;
}