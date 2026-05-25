const bill = document.getElementById("bill");
const people = document.getElementById("people");
const customTip = document.getElementById("customTip");

const tipAmount = document.getElementById("tipAmount");
const grandTotal = document.getElementById("grandTotal");
const perPerson = document.getElementById("perPerson");

const billError = document.getElementById("billError");
const peopleError = document.getElementById("peopleError");
const tipError = document.getElementById("tipError");

const tipButtons = document.querySelectorAll(".tip-btn");

let selectedTip = 10;


tipButtons.forEach(button => {

    button.addEventListener("click", () => {

        tipButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        selectedTip = Number(button.dataset.tip);

        customTip.value = "";

        calculate();
    });

});


customTip.addEventListener("input", () => {

    tipButtons.forEach(btn =>
        btn.classList.remove("active")
    );

    selectedTip = Number(customTip.value);

    calculate();
});


[bill, people].forEach(input => {
    input.addEventListener("input", calculate);
});


function calculate() {

    billError.textContent = "";
    peopleError.textContent = "";
    tipError.textContent = "";

    bill.classList.remove("invalid");
    people.classList.remove("invalid");
    customTip.classList.remove("invalid");

    const billValue = parseFloat(bill.value);
    const peopleValue = parseInt(people.value);

    let valid = true;


    if (bill.value.trim() === "") {

        billError.textContent =
            "Please enter bill amount.";

        bill.classList.add("invalid");

        valid = false;
    }
    else if (billValue <= 0) {

        billError.textContent =
            "Please enter a valid bill amount.";

        bill.classList.add("invalid");

        valid = false;
    }


    if (people.value.trim() === "") {

        peopleError.textContent =
            "Please enter number of people.";

        people.classList.add("invalid");

        valid = false;
    }
    else if (!Number.isInteger(peopleValue) || peopleValue < 1) {

        peopleError.textContent =
            "Please enter a valid number of people.";

        people.classList.add("invalid");

        valid = false;
    }


    if (selectedTip < 0 || selectedTip > 100) {

        tipError.textContent =
            "Tip must be between 0% and 100%.";

        customTip.classList.add("invalid");

        valid = false;
    }


    if (!valid) {

        tipAmount.textContent = "Rs. 0.00";
        grandTotal.textContent = "Rs. 0.00";
        perPerson.textContent = "Rs. 0.00";

        return;
    }


    const tip = billValue * selectedTip / 100;

    const total = billValue + tip;

    const share = total / peopleValue;

    tipAmount.textContent =
        `Rs. ${tip.toFixed(2)}`;

    grandTotal.textContent =
        `Rs. ${total.toFixed(2)}`;

    perPerson.textContent =
        `Rs. ${share.toFixed(2)}`;
}


document
    .getElementById("resetBtn")
    .addEventListener("click", () => {

        bill.value = "";
        people.value = "";
        customTip.value = "";

        selectedTip = 10;

        tipButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        tipButtons[0].classList.add("active");

        bill.classList.remove("invalid");
        people.classList.remove("invalid");
        customTip.classList.remove("invalid");

        billError.textContent = "";
        peopleError.textContent = "";
        tipError.textContent = "";

        tipAmount.textContent = "Rs. 0.00";
        grandTotal.textContent = "Rs. 0.00";
        perPerson.textContent = "Rs. 0.00";
    });