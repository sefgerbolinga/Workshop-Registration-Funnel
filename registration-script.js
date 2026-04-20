// ================================================
//  Accounting for Non-Accountants with AI
//  Workshop Registration Landing Page
//  The Spark Bacolod · Rewired Life Press · 2026
//
//  Add this before </body>:
//  <script src="script.js"></script>
// ================================================

function handleRegister(){
  const name=document.getElementById('name').value.trim();
  const email=document.getElementById('email').value.trim();
  const phone=document.getElementById('phone').value.trim();
  if(!name){alert('Please enter your full name.');return;}
  if(!email||!email.includes('@')){alert('Please enter a valid email address.');return;}
  if(!phone){alert('Please enter your mobile number.');return;}
  document.getElementById('form-content').style.display='none';
  document.getElementById('success-state').style.display='block';
}
function toggleFaq(btn){
  const item=btn.parentElement;
  const isOpen=item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
  if(!isOpen)item.classList.add('open');
}
