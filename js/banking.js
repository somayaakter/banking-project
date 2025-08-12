document.getElementById('deposit-button').addEventListener('click',function(){
    const inputField = document.getElementById('deposit-input');
    const inputText = inputField.value;
    const inputAmount = parseInt(inputText)

    if (inputField.value == '') {
        return alert('valo hoye jaw masud')
    }
    if (inputAmount < 1) {
        return alert('Min value is 1')
    }

   // console.log(typeof(inputAmount));
    
const depositTotalInput = document.getElementById('deposit-total');
const depositTotalText = depositTotalInput.innerText;
const previousDeposit = parseInt(depositTotalText);
const newDeposit = inputAmount + previousDeposit;

depositTotalInput.innerText = newDeposit;


//balance update
const balanceField = document.getElementById('balance-input');
const balanceText = balanceField.innerText;
const previousBalance = parseInt(balanceText);

const newBalance = previousBalance + inputAmount;
balanceField.innerText = newBalance

//clear
inputField.value = ''

})


//withdraw
document.getElementById('withdraw-button').addEventListener('click',function(){
    const inputField = document.getElementById('withdraw-input');
    const innerText = inputField.value;
    const inputAmount = parseInt(innerText);

     if (inputField.value == '') {
        return alert('valo hoye jaw masud')
    }
    if (inputAmount < 1) {
        return alert('Min value is 1')
    }

   
    
const withdrawTotalInput = document.getElementById('withdraw-total');
const withdrawTotalText = withdrawTotalInput.innerText;
const previouswithdraw = parseInt(withdrawTotalText);
const newwithdraw = inputAmount + previouswithdraw;

withdrawTotalInput.innerText = newwithdraw;


//balance update
const balanceField = document.getElementById('balance-input');
const balanceText = balanceField.innerText;
const previousBalance = parseInt(balanceText);

const newBalance = previousBalance - inputAmount;
balanceField.innerText = newBalance

//clear
inputField.value = ''


})
