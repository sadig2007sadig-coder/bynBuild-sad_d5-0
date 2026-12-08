const $=id=>document.getElementById(id);
let accessCode=localStorage.getItem('ce_code')||'1200';
let student=localStorage.getItem('ce_student')||'';
let history=JSON.parse(localStorage.getItem('ce_history')||'[]');
const questions=[
{subject:'English',q:'Choose the correct comparative form: This car is ____ than mine.',a:['more cheap','many cheaper','cheaper','most cheap'],c:2,why:'الصفة القصيرة cheap تصبح cheaper عند المقارنة.'},
{subject:'English',q:'“Something not understood or beyond understanding” means:',a:['mystery','stern','omitted','hypothesis'],c:0,why:'Mystery تعني لغزاً أو أمراً غامضاً.'},
{subject:'English',q:'There isn’t ____ food in the fridge.',a:['some','any','few','many'],c:1,why:'نستخدم any غالباً في الجمل المنفية.'},
{subject:'Chemistry',q:'ما عدد التأكسد للكروم في المركب Na₂Cr₂O₇؟',a:['+3','+6','−2','0'],c:1,why:'مجموع أعداد التأكسد يساوي صفرًا؛ فيكون عدد تأكسد Cr هو +6.'},
{subject:'Chemistry',q:'ما الوحدة الأساسية للبروتينات؟',a:['الأحماض الأمينية','السكريات الأحادية','الأحماض الدهنية','النيوكليوتيدات'],c:0,why:'تتكون البروتينات من سلاسل أحماض أمينية.'},
{subject:'Math',q:'إذا كان ميل المستقيم موجباً، فإن المستقيم:',a:['يصعد من اليسار إلى اليمين','يهبط من اليسار إلى اليمين','رأسي دائماً','أفقي دائماً'],c:0,why:'الميل الموجب يعني زيادة y عند زيادة x.'},
{subject:'Math',q:'ما مشتقة الثابت؟',a:['1','الثابت نفسه','0','غير معرفة'],c:2,why:'مشتقة أي ثابت تساوي صفراً.'}
];
let current=[],answers={},idx=0;
function showApp(){ $('login').classList.add('hidden');$('app').classList.remove('hidden');$('welcomeName').textContent=student||'طالبنا العزيز';updateStats(); }
$('loginBtn').onclick=()=>{const n=$('studentName').value.trim(),c=$('accessCode').value.trim();if(!n){$('loginError').textContent='اكتب اسم الطالب أولاً.';return}if(c!==accessCode){$('loginError').textContent='رمز الدخول غير صحيح.';return}student=n;localStorage.setItem('ce_student',student);showApp()};
$('logoutBtn').onclick=()=>{localStorage.removeItem('ce_student');student='';$('app').classList.add('hidden');$('login').classList.remove('hidden')};
function updateStats(){$('testsCount').textContent=history.length;$('bestScore').textContent=history.length?Math.max(...history.map(x=>x.score))+'%':'—';$('history').innerHTML=history.length?history.slice().reverse().map(x=>`<div class="history-item"><span>${x.date} • ${x.subject}</span><b>${x.score}%</b></div>`).join(''):'<div class="empty">لم تكمل أي اختبار بعد. ابدأ تدريبك الأول الآن.</div>'}
function navigate(v){document.querySelectorAll('.view').forEach(x=>x.classList.add('hidden'));$(v+'View').classList.remove('hidden');document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x.dataset.view===v));if(v==='progress')updateStats()}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navigate(b.dataset.go));
$('startQuiz').onclick=()=>{let s=$('subject').value;current=questions.filter(q=>s==='all'||q.subject===s).sort(()=>Math.random()-.5).slice(0,5);answers={};idx=0;renderQuestion()};
function renderQuestion(){if(idx>=current.length){let score=Math.round(current.reduce((n,q,i)=>n+(answers[i]===String(q.c)?1:0),0)/current.length*100);let subj=$('subject').value==='all'?'متنوع':$('subject').selectedOptions[0].text;history.push({score,subject:subj,date:new Date().toLocaleDateString('ar')});localStorage.setItem('ce_history',JSON.stringify(history));$('quizArea').innerHTML=`<div class="result"><h3>انتهى الاختبار يا ${student}</h3><h2>${score}%</h2><p>أجبت إجابة صحيحة عن ${current.filter((q,i)=>answers[i]===String(q.c)).length} من ${current.length} أسئلة.</p><button class="primary" onclick="document.getElementById('startQuiz').click()">إعادة الاختبار</button></div>`;updateStats();return}
let q=current[idx];$('quizArea').innerHTML=`<div class="question"><span class="eyebrow">السؤال ${idx+1} من ${current.length} • ${q.subject}</span><h3>${q.q}</h3>${q.a.map((a,i)=>`<label class="choice"><input type="radio" name="answer" value="${i}" ${answers[idx]===String(i)?'checked':''}> ${a}</label>`).join('')}<button id="nextQ" class="primary">${idx===current.length-1?'إنهاء الاختبار':'السؤال التالي'}</button></div>`;$('nextQ').onclick=()=>{let v=document.querySelector('input[name=answer]:checked');if(!v){alert('اختر إجابة للمتابعة.');return}answers[idx]=v.value;idx++;renderQuestion()}}
$('changeCode').onclick=()=>{let v=$('newCode').value.trim();if(!/^\d{4,12}$/.test(v)){$('adminMsg').textContent='أدخل رمزاً من 4 إلى 12 رقماً.';return}accessCode=v;localStorage.setItem('ce_code',v);$('adminMsg').textContent='تم حفظ الرمز في هذا المتصفح.';$('newCode').value=''};
if(student)showApp();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
