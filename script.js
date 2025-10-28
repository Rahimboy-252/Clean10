var btn = document.getElementById("btn");
var clearBtn = document.getElementById("clear");
var input = document.getElementById("inp");
var result = document.getElementById("result");

btn.onclick = function() {
    var n = parseInt(input.value);
    if(!n || n < 1) {
        result.innerHTML = "Enter valid number";
        return;
    }

    var a = 0, b = 1;
    var seq = [a];
    
    if(n > 1) {
        seq.push(b);
        for(var i = 2; i < n; i++) {
            var c = a + b;
            seq.push(c);
            a = b;
            b = c;
        }
    }
    
    result.innerHTML = seq.join(", ");
}

clearBtn.onclick = function() {
    input.value = "";
    result.innerHTML = "";
}
