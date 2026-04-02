function patternOfL(N){
    for(let i = 1; i <= N; i++){
        if(i == N){
            console.log(("* ").repeat(N));
            break;
        }
        console.log("*");
    }
}

const N = 5;

//patternOfL(N);


function binarySquare(n){
    for(let i = 1; i <= n; i++){
        let str = ""
        for(let j = 0; j < n; j++){
            str += (i + j) % 2;
        }
        console.log(str);
    }
}

let n = 1;
//binarySquare(n);


function strangePattern(n1, m1){
    for(let i = 1; i <= n1; i++){
        let str1 = "+";
        let str2 = "+";
        for(let j = 1; j <= m1; j++){
           str1 += "/\\"
           str2 += "\\/"
        }
        str1 += "+";
        str2 += "+";

        console.log(str1 +"\n"+ str2);
    }

}

let n1 = 3;
let m1 = 4;
//strangePattern(n1, m1);


function solve(n2){
    for(let i = 1; i <= n2; i++){
        let str = "*"
        for(let j = 1; j <= n2; j++){
            if(i == 1 || i == n2){
                str += "*".repeat(n2 - 2);
                break;
            }else{
                str += " ";
                break;
            }

        }

        str += "*"
        console.log(str);
    } 
}

let n2 = 4;
//solve(n2);


function numberPattern(n3){
    for(let i = 1; i <= 5; i++){
        let str = ""
        for(let j = 1; j <= i; j++){
            str += j;
        }
        console.log(str);
    }

    for(let i = 5; i >= 1; i--){
        let str = ""
        for(let j = 1; j <= i; j++){
            str += j;
        }
        console.log(str);
    }
}

let n3 = 5;
//numberPattern(n3);


function invertedL(n4){
    for(let i = 1; i <= n4; i++){
        let str = ""
        for(let j = 1; j <= n4; j++){
            if(i == 1){
                str += "*".repeat(n4);
                break;
            }else{
                str += "*";
                break;
            }

        }
        console.log(str);
    }

}

n4 = 4
invertedL(n4);