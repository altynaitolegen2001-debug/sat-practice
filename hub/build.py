"""Builds the code for Thinkific > Settings > Code & analytics > Site footer code: hub + course pages + lessons."""
import re
P='/mnt/project-files/thinkific-landing-pages/'
hub=open('/mnt/project-files/thinkific-hub/footer-code.html').read()
land=open(P+'landing-script.html').read()
mini=lambda f:''.join(l.strip() for l in open(P+f).read().splitlines())
a=land.index('css=`')+5;b=land.index('`;',a);land=land[:a]+mini('landing.css')+land[b:]
open(P+'landing-script.html','w').write(land)
player='''<script>
/* Calm light look inside lessons (/courses/take/...). Only colors, cover and one line of text; lessons and quizzes are untouched. To go back: delete this script. */
(function(){
var H=document.documentElement,css=`'''+mini('player.css')+'''`,U='https://import.cdn.thinkific.com/1082036/',A='a5d1f56be458440d934ecd56932241e1_cover-',B='f6edeb6cc44743c0afb2ff11ce65a1e1_nu-',
C={'sat-mock-tests':[A+'3616644-sat-mock-tests','Sit the test in one go, just like on the real day.'],'sat-math-course':[A+'3315173-sat-math','Watch the video, then take the quiz. One topic at a time.'],'master-the-sat':[A+'3304497-sat-verbal','A little grammar, a few new words, one quiz.'],'sat-quiz-1':[A+'3141616-sat-daily-quiz','Read, learn the words, take the quiz.'],'daily-challenges-nuet-june':[B+'3303002-nuet-daily-challenges','Pass a quiz with 70% or more to earn league points.'],'master-math-for-nuet':[B+'3152412-nuet-math','Watch the video, then take the quiz. One topic at a time.'],'nazarbayev-university-entrance-test-course':[B+'3152042-nuet-critical-thinking','Learn one question type, then practise it.'],'new-course-1':['3uIoQkhSF6oyneomchFv_3620454-pre-ielts-academic','Learn one task, practise it, then check your mistakes.'],'new-course-2':[B+'3090471-math-booster','Small steps every day build a strong base.']};
function run(){
var m=location.pathname.match(/^\\/courses\\/take\\/([^\\/]+)/);
if(!m){H.removeAttribute('data-bl-player');return}
if(!H.hasAttribute('data-bl-player'))H.setAttribute('data-bl-player','1');
if(!document.getElementById('bl-player')){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap';document.head.appendChild(l);var s=document.createElement('style');s.id='bl-player';s.textContent=css.replace(/@/g,'html[data-bl-player]');document.head.appendChild(s)}
var c=C[m[1]],n=document.querySelector('.course-progress__container .course-progress__school-name');
if(c&&n&&!document.querySelector('.bl-hero')){var i=document.createElement('img');i.className='bl-hero';i.alt='';i.src=U+c[0]+'.jpg';var h=document.createElement('div');h.className='bl-hw';h.appendChild(i);n.after(h);if(window.blSnow)window.blSnow(h,12,'#fff','absolute',210);var t=document.createElement('p');t.className='bl-tag';t.textContent=c[1];n.parentElement.appendChild(t)}
}
run();setInterval(run,500);
})();
</script>
'''
open(P+'player-script.html','w').write(player)

snow=open(P+'snow-script.html').read()
calm=open(P+'calm-script.template.html').read().replace('CSS',mini('calm.css'),1)
open(P+'calm-script.html','w').write(calm)
out=hub.rstrip()+'\n'+snow.rstrip()+'\n'+land.rstrip()+'\n'+calm.rstrip()+'\n'+player
open(P+'footer-code-all.html','w').write(out)
R='/home/user/sat-practice/hub/'
open(R+'footer-code.txt','w').write(out);open(R+'player-script.txt','w').write(player);open(R+'landing-script.txt','w').write(land);open(R+'calm-script.txt','w').write(calm)
for i,s in enumerate(re.findall(r'<script>(.*?)</script>',out,re.S)):open(f'/tmp/s{i}.js','w').write(s)
print(len(out))
