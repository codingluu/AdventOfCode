const seed = "vgbkdrqc";
const pwStart: number = 1279;
const pwLenght: number = 16;

// const seed = "abcde";
// const pwStart: number = 60;
// const pwLenght: number = 8;

function generateStringSeed(
    seed: string, 
    pwStart: number, 
    pwLenght: number)
    : string[]
    {
        const minStringLenght: number = pwStart + pwLenght;
        let stringSeed: string[] = seed.split("");
        for(let n = 1; stringSeed.length < minStringLenght; n++ ){
            let suffix = stringSeed.slice(n-1, (n-1)+n).reverse();
            stringSeed = stringSeed.concat(suffix);
            // console.log("n ist gleich: ", n);
            // console.log("neuer String: ", stringSeed);
        }
        return stringSeed;  
}

function getPwFromSeedString(
    seed: string[], 
    pwStart: number, 
    pwLenght: number)
    : string
    {
        return seed.slice(pwStart-1, pwLenght+pwStart-1).join("");

}

console.log(getPwFromSeedString(generateStringSeed(seed, pwStart, pwLenght), pwStart, pwLenght)); //vvbgdvckbqrdkvcq