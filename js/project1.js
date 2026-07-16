/*
To remind myself of how to link a CSS file to an HTML file, I asked Google AI "how to link a css file with an html file".
To remind myself of the syntax and values used for table appearances, I asked Google AI "simple standard css style for table".
When I got an error regarding my use of CSS, I copy/pasted the error into Google AI "Refused to apply style from 'http://127.0.0.1:5501/css/styles.css' because its MIME type ('text/html') is not a supported stylesheet MIME type, and strict MIME checking is enabled."
After I tried all of the troubleshooting options Google AI had suggested, except the ones about configuring server files (since I was afraid I'd mess things up as I've done before with things like that), I asked Google AI "I asked you about troubleshooting CSS, you said it might be an incorrect filepath, I checked and the filepath is correct, you said it could be browser caching, I restarted everything so i know it's not the cache, you said it could be outside root folder, I checked and it's not outside root folder. you said it could be incorrect startup, I opened the entire folder in vscode before selecting open with live server, you said there could be misspellings or syntax errors, I checked and there are none, you said there could be incorrect file types, I checked and there are none, I tried everything you suggested and nothing works, so now what"
And, finally, to enable the use of the enter button to run the program, and not just clicking the button, I asked Google AI "in javascript how can I set a form field to trigger the same onclick event in the event the user presses enter"
*/

const init = () => {
  let btn = document.querySelector("#submit");
  btn.addEventListener("click", calculateTaxes);

  let form = document.querySelector("#taxCalcForm");
  form.addEventListener("submit", calculateTaxes);
};

window.onload = init;

const calculateTaxes = () => {
  "use strict";

  //So, in the event the user presses enter instead of clicking the button, the content doesn't flicker away
  event.preventDefault();

  //Get the numberString from the form, turn it to a Number, and empty the form field
  let grossPayField = document.getElementById("grossPay");
  let grossPay = Number(grossPayField.value);
  grossPayField.value = "";
  console.log("Gross Pay: " + grossPay);

  //If a table is already displayed, remove it before displaying a new one
  let oldTable = document.getElementById("taxTable");
  if (oldTable) {
    let oldTableParent = oldTable.parentNode;
    oldTableParent.removeChild(oldTable);
  }

  //Call each tax calculating method and assign the returned value to a variable
  let fedTax = calculateFederalTax(grossPay);
  let stateTax = calculateStateTax(grossPay);
  let medTax = calculateMedicareTax(grossPay);
  let socSecTax = calculateSocSecTax(grossPay);
  let totalTax = calculateTotalTaxes(fedTax, stateTax, medTax, socSecTax);
  let netPay = calculateNetPay(grossPay, totalTax);

  //Send all the calculated values to be displayed
  displayTaxes(grossPay, fedTax, stateTax, medTax, socSecTax, totalTax, netPay);
};

const calculateFederalTax = (grossPay) => {
  "use strict";

  //Establish all the bracket limits and tax rates
  const bracket1Limit = 11600;
  const bracket1TaxRate = 0.1;
  const bracket2Limit = 47150;
  const bracket2TaxRate = 0.12;
  const bracket3Limit = 100525;
  const bracket3TaxRate = 0.22;
  const bracket4Limit = 191950;
  const bracket4TaxRate = 0.24;
  const bracket5Limit = 243725;
  const bracket5TaxRate = 0.32;
  const bracket6Limit = 609350;
  const bracket6TaxRate = 0.35;
  const bracket7TaxRate = 0.37;

  //Check the user's gross pay, calculate the proper federal tax, return the calculated value
  if (grossPay <= bracket1Limit) {
    let tax = (grossPay * bracket1TaxRate).toFixed(2);
    console.log("FedTax: " + tax);
    return tax;
  } else if (grossPay <= bracket2Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (grossPay - bracket1Limit) * bracket2TaxRate;
    let total = (tax1 + tax2).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  } else if (grossPay <= bracket3Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (grossPay - bracket2Limit) * bracket3TaxRate;
    let total = (tax1 + tax2 + tax3).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  } else if (grossPay <= bracket4Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (bracket3Limit - bracket2Limit) * bracket3TaxRate;
    let tax4 = (grossPay - bracket3Limit) * bracket4TaxRate;
    let total = (tax1 + tax2 + tax3 + tax4).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  } else if (grossPay <= bracket5Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (bracket3Limit - bracket2Limit) * bracket3TaxRate;
    let tax4 = (bracket4Limit - bracket3Limit) * bracket4TaxRate;
    let tax5 = (grossPay - bracket4Limit) * bracket5TaxRate;
    let total = (tax1 + tax2 + tax3 + tax4 + tax5).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  } else if (grossPay <= bracket6Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (bracket3Limit - bracket2Limit) * bracket3TaxRate;
    let tax4 = (bracket4Limit - bracket3Limit) * bracket4TaxRate;
    let tax5 = (bracket5Limit - bracket4Limit) * bracket5TaxRate;
    let tax6 = (grossPay - bracket5Limit) * bracket6TaxRate;
    let total = (tax1 + tax2 + tax3 + tax4 + tax5 + tax6).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  } else {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (bracket3Limit - bracket2Limit) * bracket3TaxRate;
    let tax4 = (bracket4Limit - bracket3Limit) * bracket4TaxRate;
    let tax5 = (bracket5Limit - bracket4Limit) * bracket5TaxRate;
    let tax6 = (bracket6Limit - bracket5Limit) * bracket6TaxRate;
    let tax7 = (grossPay - bracket6Limit) * bracket7TaxRate;
    let total = (tax1 + tax2 + tax3 + tax4 + tax5 + tax6 + tax7).toFixed(2);
    console.log("FedTax: " + total);
    return total;
  }
};

const calculateStateTax = (grossPay) => {
  "use strict";

  //Establish all the bracket limits and tax rates
  const bracket1Limit = 12760;
  const bracket1TaxRate = 0.0354;
  const bracket2Limit = 25520;
  const bracket2TaxRate = 0.0465;
  const bracket3Limit = 280950;
  const bracket3TaxRate = 0.053;
  const bracket4TaxRate = 0.0765;

  //Check the user's gross pay, calculate the proper state tax, return the calculated value
  if (grossPay <= bracket1Limit) {
    let tax = (grossPay * bracket1TaxRate).toFixed(2);
    console.log("StateTax: " + tax);
    return tax;
  } else if (grossPay <= bracket2Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (grossPay - bracket1Limit) * bracket2TaxRate;
    let total = (tax1 + tax2).toFixed(2);
    console.log("StateTax: " + total);
    return total;
  } else if (grossPay <= bracket3Limit) {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (grossPay - bracket2Limit) * bracket3TaxRate;
    let total = (tax1 + tax2 + tax3).toFixed(2);
    console.log("StateTax: " + total);
    return total;
  } else {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (bracket2Limit - bracket1Limit) * bracket2TaxRate;
    let tax3 = (bracket3Limit - bracket2Limit) * bracket3TaxRate;
    let tax4 = (grossPay - bracket3Limit) * bracket4TaxRate;
    let total = (tax1 + tax2 + tax3 + tax4).toFixed(2);
    console.log("StateTax: " + total);
    return total;
  }
};

const calculateMedicareTax = (grossPay) => {
  "use strict";

  //Establish all the bracket limits and tax rates
  const bracket1Limit = 200000;
  const bracket1TaxRate = 0.0145;
  const bracket2TaxRate = 0.0235;

  //Check the user's gross pay, calculate the proper Medicare tax, return the calculated value
  if (grossPay <= bracket1Limit) {
    let tax = (grossPay * bracket1TaxRate).toFixed(2);
    console.log("MedTax: " + tax);
    return tax;
  } else {
    let tax1 = bracket1Limit * bracket1TaxRate;
    let tax2 = (grossPay - bracket1Limit) * bracket2TaxRate;
    let total = (tax1 + tax2).toFixed(2);
    console.log("MedTax: " + total);
    return total;
  }
};

const calculateSocSecTax = (grossPay) => {
  "use strict";

  //Establish the wage base and tax rate
  const wageBase = 168600;
  const taxRate = 0.062;

  //Calculate the tax to be paid for both the wage base and the user's gross pay, return the smaller amount
  let socSecTax = Math.min(wageBase * taxRate, grossPay * taxRate).toFixed(2);
  console.log("SocSecTax: " + socSecTax);
  return socSecTax;
};

const calculateTotalTaxes = (fedTax, stateTax, medTax, socSecTax) => {
  "use strict";

  //Convert all passed numeric Strings to Numbers
  let fed = Number(fedTax);
  let state = Number(stateTax);
  let med = Number(medTax);
  let socSec = Number(socSecTax);

  //Calculate and return total
  let total = (fed + state + med + socSec).toFixed(2);
  console.log("TotalTax: " + total);
  return total;
};

const calculateNetPay = (grossPay, totalTax) => {
  "use strict";

  //Calculate and return pay after taxes
  let netPay = (grossPay - totalTax).toFixed(2);
  console.log("NetPay: " + netPay);
  return netPay;
};

const displayTaxes = (
  grossPay,
  fedTax,
  stateTax,
  medTax,
  socSecTax,
  totalTax,
  netPay,
) => {
  "use strict";

  //Create table element for displaying data
  let tableElement = document.createElement("table");
  tableElement.setAttribute("id", "taxTable");

  //Create row and data elements for displaying Gross Pay
  let trElementGrossPay = document.createElement("tr");
  trElementGrossPay.setAttribute("id", "grossPay");
  let tdElementGrossPay = document.createElement("td");
  tdElementGrossPay.innerHTML = "Gross Pay";
  let tdElementGrossPayValue = document.createElement("td");
  tdElementGrossPayValue.innerHTML = `\$${grossPay}`;

  //Create row and data elements for displaying Federal Tax
  let trElementFedTax = document.createElement("tr");
  trElementFedTax.setAttribute("id", "fedTax");
  let tdElementFedTax = document.createElement("td");
  tdElementFedTax.innerHTML = "Federal Taxes";
  let tdElementFedTaxValue = document.createElement("td");
  tdElementFedTaxValue.innerHTML = `\$${fedTax}`;

  //Create row and data elements for displaying State Tax
  let trElementStateTax = document.createElement("tr");
  trElementStateTax.setAttribute("id", "stateTax");
  let tdElementStateTax = document.createElement("td");
  tdElementStateTax.innerHTML = "State Taxes";
  let tdElementStateTaxValue = document.createElement("td");
  tdElementStateTaxValue.innerHTML = `\$${stateTax}`;

  //Create row and data elements for displaying Medicare Tax
  let trElementMedTax = document.createElement("tr");
  trElementMedTax.setAttribute("id", "medTax");
  let tdElementMedTax = document.createElement("td");
  tdElementMedTax.innerHTML = "FICA Medicare Taxes";
  let tdElementMedTaxValue = document.createElement("td");
  tdElementMedTaxValue.innerHTML = `\$${medTax}`;

  //Create row and data elements for displaying Social Security Tax
  let trElementSocSecTax = document.createElement("tr");
  trElementSocSecTax.setAttribute("id", "socSecTax");
  let tdElementSocSecTax = document.createElement("td");
  tdElementSocSecTax.innerHTML = "FICA SSN Taxes";
  let tdElementSocSecTaxValue = document.createElement("td");
  tdElementSocSecTaxValue.innerHTML = `\$${socSecTax}`;

  //Create row and data elements for displaying Total Tax
  let trElementTotalTax = document.createElement("tr");
  trElementTotalTax.setAttribute("id", "totalTax");
  let tdElementTotalTax = document.createElement("td");
  tdElementTotalTax.innerHTML = "Total Taxes";
  let tdElementTotalTaxValue = document.createElement("td");
  tdElementTotalTaxValue.innerHTML = `\$${totalTax}`;

  //Create row and data elements for displaying pay after tax
  let trElementNetPay = document.createElement("tr");
  trElementNetPay.setAttribute("id", "netPay");
  let tdElementNetPay = document.createElement("td");
  tdElementNetPay.innerHTML = "Net Pay";
  let tdElementNetPayValue = document.createElement("td");
  tdElementNetPayValue.innerHTML = `\$${netPay}`;

  //For pay after tax, append data cells to table row, then append row to table
  trElementNetPay.appendChild(tdElementNetPayValue);
  trElementNetPay.insertBefore(tdElementNetPay, tdElementNetPayValue);
  tableElement.appendChild(trElementNetPay);

  //For total tax, append data cells to table row, then append row to table
  trElementTotalTax.appendChild(tdElementTotalTaxValue);
  trElementTotalTax.insertBefore(tdElementTotalTax, tdElementTotalTaxValue);
  tableElement.insertBefore(trElementTotalTax, trElementNetPay);

  //For social security tax, append data cells to table row, then append row to table
  trElementSocSecTax.appendChild(tdElementSocSecTaxValue);
  trElementSocSecTax.insertBefore(tdElementSocSecTax, tdElementSocSecTaxValue);
  tableElement.insertBefore(trElementSocSecTax, trElementTotalTax);

  //For medicare tax, append data cells to table row, then append row to table
  trElementMedTax.appendChild(tdElementMedTaxValue);
  trElementMedTax.insertBefore(tdElementMedTax, tdElementMedTaxValue);
  tableElement.insertBefore(trElementMedTax, trElementSocSecTax);

  //For state tax, append data cells to table row, then append row to table
  trElementStateTax.appendChild(tdElementStateTaxValue);
  trElementStateTax.insertBefore(tdElementStateTax, tdElementStateTaxValue);
  tableElement.insertBefore(trElementStateTax, trElementMedTax);

  //For federal tax, append data cells to table row, then append row to table
  trElementFedTax.appendChild(tdElementFedTaxValue);
  trElementFedTax.insertBefore(tdElementFedTax, tdElementFedTaxValue);
  tableElement.insertBefore(trElementFedTax, trElementStateTax);

  //For gross pay, append data cells to table row, then append row to table
  trElementGrossPay.appendChild(tdElementGrossPayValue);
  trElementGrossPay.insertBefore(tdElementGrossPay, tdElementGrossPayValue);
  tableElement.insertBefore(trElementGrossPay, trElementFedTax);

  //Append constructed table to HTML document body
  document.body.appendChild(tableElement);
};
