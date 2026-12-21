const seed = "vgbkdrqc";
const pwStart: number = 1279 + 100000000000000;
const pwLenght: number = 16;

function segmentStart(n: number): number{
    return seed.length + n * (n - 1) /2
}

function findSegment(p: number): number{ 
    let n = Math.floor(Math.sqrt(2 * (p - seed.length)));
    if(n < 1) n = 1;

    while(segmentStart(n) > p){
        n -= 1;
    }

    while(segmentStart(n + 1) <= p){
        n += 1;
    }

    return n;
}

function quellPos(p: number): number{
    const n = findSegment(p);
    const offset = p - segmentStart(n);
    return (2 * n - 2) - offset;
}

function zeichenAn(p: number): string{
    while(p >= seed.length){
        p = quellPos(p);
    }
    return seed[p];
}

let pw = "";

for(let i = 0; i <= pwLenght - 1; i++){
    let p = (pwStart - 1) + i;
    pw += zeichenAn(p);
}

console.log(pw); // cqrkdgbvdgbvcqqb