// login button functionality
document.getElementById('loginButton').addEventListener('click',function(e){
e.preventDefault()
const mobileNumber = 1314383465;
const pinNumber = 1936;
const mobileNumberValue = document.getElementById('mobile-number').value;
const mobileNumberValueConverted = parseInt(mobileNumberValue);

const pinNumberValue = document.getElementById('pin-number').value;
const pinNumberValueConverted = parseInt(pinNumberValue);

// console.log(mobileNumberValueConverted,pinNumberValueConverted);

if(mobileNumber === mobileNumberValueConverted && pinNumber === pinNumberValueConverted) 
    {
window.location.href="./main.html"
    }
    else{
        alert('Invalid Credentials')
    }
})
