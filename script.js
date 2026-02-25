function calculateLoan() {

  let amount = document.getElementById('amount').value;
  let interest = document.getElementById('interest').value / 100 / 12;
  let years = document.getElementById('years').value * 12;

  if(!amount || !interest || !years){
    document.getElementById('result').innerText = "Please fill all fields";
    return;
  }

  let emi = (amount * interest * Math.pow(1 + interest, years)) /
            (Math.pow(1 + interest, years) - 1);

  document.getElementById('result').innerText =
    "Monthly EMI: ₹ " + emi.toFixed(2);
}




const testimonials = [

  `"Amazing service! I got my loan approved within 24 hours."<br><br>— Rahul Sharma`,

  `"Very smooth process and low interest rates."<br><br>— Priya Mehta`,

  `"Highly recommended for business loans."<br><br>— Amit Verma`

];

let i = 0;

setInterval(() => {

  i = (i + 1) % testimonials.length;
  document.getElementById("testimonial").innerHTML = testimonials[i];

}, 3000);




function toggleMenu(){
  document.getElementById("nav").classList.toggle("active");
}