let baseUrl = "https://api.frankfurter.dev/v1/latest?";

const selects = document.querySelectorAll(".dropDown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg b");

for(let selectOption of selects)
{
    for (currencyCode in countryList)
    {
        let newOption = document.createElement("option");

        newOption.innerText = currencyCode;
        newOption.value = currencyCode;
        selectOption.append(newOption);
        
        if(selectOption.name === "FROM" && currencyCode === "USD"){
            newOption.selected = "selected";
        }
        else if(selectOption.name === "TO" && currencyCode === "INR"){
            newOption.selected = "selected";
        }
        
        selectOption.addEventListener("change", (evt)=> {
            updateFlag(evt.target);
        });
    }
}

const updateFlag = (element) =>
{
    let currCode = countryList[element.value];
    let flagUrl = `https://flagsapi.com/${currCode}/flat/64.png`;
    let parrentEle = element.parentElement.querySelector("img");
    parrentEle.src = flagUrl;
}

btn.addEventListener("click", (evnt) => 
{
    evnt.preventDefault(); // %%IMP: this will not allow to change the url content after clicking on the elements
    fetchConversionRate();
});

const fetchConversionRate = async () =>
{
    let amt = document.querySelector(".amount input");
    let amtValue = amt.value;
    if(isNaN(amt.value) || amt.value === "" || amt.value < 1)
    {
        amt.value = "1";
        amtValue = 1;
    }

    const convUrl = `${baseUrl}base=${fromCurr.value}&symbols=${toCurr.value}`;

    let data = await GetExchangeRateAsync(convUrl);

    if (data === null){
        msg.innerText = `${amt.value} ${fromCurr.value} : ??? ${toCurr.value}.`;
        return;
    }

    let conversionAmt = data.rates[toCurr.value];
    let finalAmt = amt.value * conversionAmt;
    console.log(amt.value, " X " ,conversionAmt, " = ", finalAmt);
    
    msg.innerText = `${amt.value} ${fromCurr.value} : ${finalAmt} ${toCurr.value}.`;
}

async function GetExchangeRateAsync(convUrl) 
{
    try 
    {
        let res = await fetch(convUrl);
        console.log(res);
        if(res.status !== 200){
            return null;
        }
        let data = await res.json();
        console.log(data);
        return data;
    } catch (error) 
    {
        console.log(error);
        return null;
    }
}

window.addEventListener("load", ()=>{
    fetchConversionRate();
});