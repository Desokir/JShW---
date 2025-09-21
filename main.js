function min(a, b) {
    if (a < b) {
        document.write("Меньшее число: " + a + "<br>");
    } else {
        document.write("Меньшее число: " + b + "<br>");
    }
}

function power(base, exponent) {
    let result = 1;
    for (let i = 0; i < exponent; i++) {
        result = result * base;
    }
    document.write(base + " ^ " + exponent + " = " + result + "<br>");
}

function isPrime(num) {
    if (num < 2) {
        document.write( num + " → не простое <br>");
        return;
    }
    let flag = true;
     for (let i = 2; i < num; i++) {
       if (num % i === 0) {
            flag = false;
         }
     }

    if (flag) {
        document.write(num + " → простое<br>");
    } else {
        document.write(num + " → не простое<br>");
    }
}

function multiplicationTable(n) {
    document.write("<b>Таблица умножения для " + n + ":</b><br>");
    for (let i = 1; i <= 10; i++) {
        document.write(n + " x " + i + " = " + (n * i) + "<br>");
    }
    document.write("<hr>");
}

min(7, 3);
power(2, 5);
isPrime(7);

for (let num = 2; num <= 3; num++) {
    multiplicationTable(num);
}