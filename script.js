console.log("The scripts are working ...")

const url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json"

async function getData() {
    const currencies = await fetch(url)

    if(currencies.ok){

        const result = await currencies.json()
        console.log(result)
        return Object.keys(result)
    }
    else{
        throw new Error(`HTTP error! status: ${currencies.status}`);
    }
}

let currencyKeys;

getData().then(keys => {
    currencyKeys=keys
    console.log("keys", keys)
    optionsloop(keys)
})


function optionsloop(keys){
    let selectDropdown = document.querySelector("#fromCurrency")
    for (const currency of keys) {
        const options = document.createElement("option")
        options.value = currency
        options.innerText = currency.toUpperCase()
        selectDropdown.append(options)
    }
    selectDropdown.value = "inr";
    selectDropdown = document.querySelector("#toCurrency")
    for (const currency of keys) {
        const options = document.createElement("option")
        options.value = currency
        options.innerText = currency.toUpperCase()
        selectDropdown.append(options)
    }
    selectDropdown.value = "usd";
}


//working on the input
const fromcur = document.querySelector("#fromcur");
const convert = document.querySelector("#convert");
const tocur = document.querySelector("#tocur")


//fetching the currency
async function outputAmount(curFromExc,curToExc) {
    const currencies = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${curFromExc}.json`)

    if(currencies.ok){

        const result = await currencies.json()
        let curFromExcValue = 1;
        let curToExcValue = Number(result[curFromExc][curToExc])  //This will store the value of output currency
        let userInputAmount = Number(fromcur.value)
        return (userInputAmount* curToExcValue)
    }
    else{
        throw new Error(`HTTP error! status: ${currencies.status}`);
    }
}


convert.addEventListener("click", async () =>{
    let selectDropdownfrom = document.querySelector("#fromCurrency")
    let curFromExc = selectDropdownfrom.value
    let selectDropdownTo = document.querySelector("#toCurrency")
    let curToExc = selectDropdownTo.value
    let outputAmt = await outputAmount(curFromExc,curToExc)
    tocur.value = outputAmt.toFixed(2)
})

// making the swap mechanism

const swap = document.querySelector("#swap")

swap.addEventListener("click", async () =>{
    let selectDropdownfrom = document.querySelector("#fromCurrency")
    let curFromExc = selectDropdownfrom.value
    let selectDropdownTo = document.querySelector("#toCurrency")
    let curToExc = selectDropdownTo.value
    let outputAmt = await outputAmount(curToExc,curFromExc)
    selectDropdownfrom.value = curToExc
    selectDropdownTo.value = curFromExc
    tocur.value = outputAmt.toFixed(2)
})