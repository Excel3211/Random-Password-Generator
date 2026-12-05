function generatePassword(length,lowercase,uppercase,numbers,symbols){
    const lowerChars="abcdefghijklmnopqrstuvwxyz";
    const upperChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nums = "0123456789";
    const characters ="!@#$%^&*_";

    let allowedChars = "";
    let password = "";

    allowedChars += lowercase? lowerChars : "";
    allowedChars += uppercase? upperChars : "";
    allowedChars += numbers? nums : "";
    allowedChars += symbols? characters : "";

    for(let i=0; i<length; i++){
        let indexOfChar = Math.floor(Math.random()* allowedChars.length);
        password += allowedChars[indexOfChar];
    }

    console.log(`Generated Password: ${password}`);
}
const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

generatePassword(passwordLength,
                includeLowercase,
                includeUppercase,
                includeNumbers,
                includeSymbols);

