const pages=[...document.querySelectorAll('.page')];
function showPage(){
  const id=(location.hash||'#home').slice(1);
  const target=document.getElementById(id);
  pages.forEach(p=>p.classList.toggle('active',p===target));
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('current',a.getAttribute('href')==='#'+id));
  document.getElementById('mainNav').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
window.addEventListener('hashchange',showPage);
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
showPage();

// Password estimator: calculation stays in this browser tab and is never stored or transmitted.
const passwordInput=document.getElementById('passwordInput');
const strengthBar=document.getElementById('strengthBar');
const strengthLabel=document.getElementById('strengthLabel');
const strengthScore=document.getElementById('strengthScore');
const tips=document.getElementById('passwordTips');
function checkPassword(){
  const value=passwordInput.value;
  if(!value){strengthBar.style.width='0';strengthLabel.textContent='Not checked';strengthScore.textContent='—';tips.innerHTML='<li>Use a long, unique passphrase.</li><li>Never reuse passwords across accounts.</li><li>Use a password manager and enable two-step verification.</li>';return;}
  let score=0;
  if(value.length>=12)score++;
  if(value.length>=16)score++;
  if(/[a-z]/.test(value)&&/[A-Z]/.test(value))score++;
  if(/\d/.test(value))score++;
  if(/[^A-Za-z0-9]/.test(value))score++;
  const common=/password|123456|qwerty|letmein|admin/i.test(value);
  if(common)score=0;
  const levels=['Weak','Getting stronger','Good','Strong','Very strong','Excellent'];
  strengthLabel.textContent=common?'Avoid common patterns':levels[score];
  strengthScore.textContent=`${score}/5`;
  strengthBar.style.width=(score/5*100)+'%';
  strengthBar.style.background=score<2?'#ff7886':score<4?'#ffc66b':'#45f3a6';
  const notes=[];
  if(value.length<12)notes.push('Try a longer passphrase (12–16+ characters).');
  if(!/[a-z]/.test(value)||!/[A-Z]/.test(value))notes.push('Mix letter cases where practical.');
  if(!/\d/.test(value))notes.push('Consider including numbers.');
  if(!/[^A-Za-z0-9]/.test(value))notes.push('Consider including a symbol.');
  if(common)notes.push('Avoid common words and predictable sequences.');
  if(!notes.length)notes.push('Good length and variety. Keep it unique for every account.');
  notes.push('This is only a simple estimate, not a security guarantee.');
  tips.innerHTML=notes.map(n=>`<li>${n}</li>`).join('');
}
passwordInput.addEventListener('input',checkPassword);
document.getElementById('togglePassword').addEventListener('click',()=>{
  const hidden=passwordInput.type==='password';passwordInput.type=hidden?'text':'password';
  document.getElementById('togglePassword').textContent=hidden?'Hide':'Show';
});
document.getElementById('clearPassword').addEventListener('click',()=>{passwordInput.value='';passwordInput.type='password';document.getElementById('togglePassword').textContent='Show';checkPassword();});

// Factual beginner quiz.
const questions=[
 {q:'You receive an unexpected message asking for your OTP to stop an account closure. What should you do?',a:['Share it quickly','Never share it; verify through the official app or website','Forward it to friends','Reply with your PIN'],c:1,e:'OTPs and PINs are private. Verify account issues through the service’s official app or website.'},
 {q:'What does HTTPS mainly help provide?',a:['A guarantee that a website is honest','An encrypted connection between browser and website','A guarantee that downloads are safe','A way to hide your identity'],c:1,e:'HTTPS encrypts the connection. It does not prove that the site itself is trustworthy.'},
 {q:'What is phishing?',a:['A trick to make people reveal information or open unsafe links','A type of computer screen','A secure backup method','A software update'],c:0,e:'Phishing uses deceptive messages or websites to trick people into revealing information or taking unsafe actions.'},
 {q:'When is it okay to test a website for security weaknesses?',a:['Whenever it is publicly accessible','Only when you own it or have explicit permission and an agreed scope','When a friend sends the link','When you use a different device'],c:1,e:'Security testing requires authorization and a clear scope. Public access is not permission.'},
 {q:'What is a good way to protect important accounts?',a:['Reuse one password everywhere','Share recovery codes with friends','Use unique passwords and enable two-step verification','Turn off account alerts'],c:2,e:'Unique passwords reduce the impact of a breach elsewhere. Two-step verification adds another layer of protection.'}
];
let qIndex=0,score=0,answered=false;
const qText=document.getElementById('questionText'),answers=document.getElementById('answerOptions'),feedback=document.getElementById('feedback'),next=document.getElementById('nextQuestion'),restart=document.getElementById('restartQuiz');
function renderQuestion(){
  answered=false;const q=questions[qIndex];
  document.getElementById('questionCount').textContent=`Question ${qIndex+1} of ${questions.length}`;
  document.getElementById('quizScore').textContent=`Score: ${score}`;
  document.getElementById('quizProgress').style.width=((qIndex)/questions.length*100)+'%';
  qText.textContent=q.q;answers.innerHTML='';feedback.textContent='';next.disabled=true;next.classList.remove('hidden');restart.classList.add('hidden');next.textContent=qIndex===questions.length-1?'See result →':'Next question →';
  q.a.forEach((answer,i)=>{const b=document.createElement('button');b.className='answer';b.type='button';b.textContent=String.fromCharCode(65+i)+'. '+answer;b.addEventListener('click',()=>chooseAnswer(i));answers.appendChild(b);});
}
function chooseAnswer(choice){
  if(answered)return;answered=true;const q=questions[qIndex];const buttons=[...answers.children];
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add('correct');else if(i===choice)b.classList.add('wrong');});
  if(choice===q.c)score++;
  feedback.textContent=(choice===q.c?'Correct. ':'Not quite. ')+q.e;
  document.getElementById('quizScore').textContent=`Score: ${score}`;next.disabled=false;
}
next.addEventListener('click',()=>{
  if(!answered)return;
  if(qIndex<questions.length-1){qIndex++;renderQuestion();}
  else{qText.textContent=`Quiz complete — you scored ${score} out of ${questions.length}.`;answers.innerHTML='';feedback.textContent=score===questions.length?'Excellent work. Keep practicing safe habits.':'Good effort. Review the lessons and try again.';next.classList.add('hidden');restart.classList.remove('hidden');document.getElementById('quizProgress').style.width='100%';}
});
restart.addEventListener('click',()=>{qIndex=0;score=0;renderQuestion();});
renderQuestion();

// This is deliberately a UI-only preview. Do not collect or save login credentials.
document.getElementById('loginForm').addEventListener('submit',event=>{
  event.preventDefault();
  document.getElementById('loginMessage').textContent='Preview only: no account was created and no sign-in occurred. Do not enter a real password here.';
  document.getElementById('demoPassword').value='';
});
