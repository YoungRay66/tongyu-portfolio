const art = {
  "baby": "assets/baby.jpg",
  "book1": "assets/book1.jpg",
  "book2": "assets/book2.jpg",
  "both": "assets/both.jpg",
  "boxend0": "assets/boxend0.jpg",
  "boxend1": "assets/boxend1.jpg",
  "boxend2": "assets/boxend2.jpg",
  "boxend3": "assets/boxend3.jpg",
  "boxside0": "assets/boxside0.jpg",
  "boxside1": "assets/boxside1.jpg",
  "boxside2": "assets/boxside2.jpg",
  "boxside3": "assets/boxside3.jpg",
  "car": "assets/car.jpg",
  "costume": "assets/costume.jpg",
  "draft1": "assets/draft1.jpg",
  "draft2": "assets/draft2.jpg",
  "draft3": "assets/draft3.jpg",
  "draft4": "assets/draft4.jpg",
  "gold": "assets/gold.jpg",
  "red": "assets/red.jpg",
  "snow": "assets/snow.jpg",
  "swallow": "assets/swallow.jpg",
  "tulip": "assets/tulip.jpg",
  "views": "assets/views.jpg",
  "X110": "assets/X110.jpg",
  "X112": "assets/X112.jpg",
  "X129": "assets/X129.jpg",
  "X130": "assets/X130.jpg",
  "X131": "assets/X131.jpg",
  "X132": "assets/X132.jpg",
  "X147": "assets/X147.jpg",
  "X148": "assets/X148.jpg",
  "X149": "assets/X149.jpg",
  "X150": "assets/X150.jpg",
  "X159": "assets/X159.jpg",
  "X160": "assets/X160.jpg",
  "X161": "assets/X161.jpg",
  "X162": "assets/X162.jpg",
  "X163": "assets/X163.jpg",
  "X164": "assets/X164.jpg",
  "X165": "assets/X165.jpg",
  "X166": "assets/X166.jpg",
  "X167": "assets/X167.jpg",
  "X168": "assets/X168.jpg",
  "X169": "assets/X169.jpg",
  "X17": "assets/X17.png",
  "X170": "assets/X170.jpg",
  "X171": "assets/X171.jpg",
  "X172": "assets/X172.jpg",
  "X173": "assets/X173.jpg",
  "X174": "assets/X174.jpg",
  "X18": "assets/X18.png",
  "X19": "assets/X19.png"
};
const $=s=>document.querySelector(s);
const picture=(key,desc='')=>'<img draggable="false" alt="'+desc+'" src="'+art[key]+'">';
const row=(cols,images,alt,cl='')=>'<div class="art '+cl+'" style="--cols:'+cols+'">'+images.map((key,i)=>picture(key,alt+(images.length>1?' · '+(i+1):''))).join('')+'</div>';
const group=(title,children)=>'<section class="gal"><h3>'+title+'</h3>'+children+'</section>';
const work=[
{style:'photo',title:'滴滴出行 · 春冬香卡',kind:'品牌物料',pg:'12–14',intro:'春天的郁金香和燕子，冬天的雪花。先看香卡拿在手里的大小，再看它们在车内如何展示。',cover:'<span class="tilt">'+picture('tulip')+'</span><span class="cut">'+picture('swallow')+'</span>',detail:()=>row(3,['tulip','swallow','snow'],'异形香卡手持实拍','hands')+group('春季与冬季系列',row(1,['both'],'春冬两组香卡及挂板'))+group('车内展示',row(1,['car'],'车内座椅背板'))},
{style:'dido',title:'滴滴出行 · Dodo',kind:'IP 形象',pg:'5–9',intro:'橙色的字母 D、圆环天线和一双短腿。换一种表情，戴一顶新帽子，角色的轮廓始终清晰。',keys:['X17','X19'],detail:()=>row(3,['X19','X17','X18'],'Dodo 表情','faces')+group('正面、侧面与背面',row(1,['views'],'Dodo 三视图'))+group('造型延展',row(1,['costume'],'Dodo 四种造型'))},
{style:'box',title:'学而思素养 · 盒装与立体书',kind:'包装与书籍',pg:'17–21',intro:'同样的标题位置、年级标记和插画区域，分出红色的「人文创作」和橙色的「创新思维」。盒侧留下小小的角色，翻到书封又出现了完整场景。',keys:['gold','red'],detail:()=>row(2,['red','gold'],'学科包装','pack')+group('盒侧的角色与信息',row(2,['boxside0','boxside2','boxside1','boxside3','boxend0','boxend2','boxend1','boxend3'],'包装盒侧面','pack'))+group('《奇思妙想》与《一路向春天》',row(2,['book1','book2'],'立体书封面','books'))},
{style:'baby',title:'FUTURE BABY',kind:'潮流插画',pg:'39–40',intro:'机车、机器人和小怪兽挤进同一幅画面。先看完整构图，再看从草稿、线稿到明暗与配色的变化。',keys:['baby'],detail:()=>row(1,['baby'],'FUTURE BABY 完稿')+group('草稿、线稿、黑白稿与彩色稿',row(2,['draft1','draft2','draft3','draft4'],'创作过程'))},
{style:'palace',title:'圆明园 · 遗失的文物',kind:'系列插画',pg:'41–43',intro:'十二张竖幅都让人物和兽首在同一个空间里相遇。把它们按生肖次序排开，色彩、姿态和场景的变化就连成了一组。',keys:['X169','X167','X166'],detail:()=>row(6,Array.from({length:12},(_,i)=>'X'+(170-i)),'十二兽首')+group('建筑概念插画',row(2,['X172','X171','X173','X174'],'圆明园建筑'))},
{style:'ielts',title:'学而思雅思 · 活动视觉',kind:'数字运营',pg:'32、35',intro:'横幅里，数字和关键词先抓住视线。到了竖屏活动页，耳机和播放器变成了带路的角色，依次引出活动内容、老师与奖励。',keys:['X129','X130','X132'],detail:()=>row(2,['X130','X131','X132','X129'],'网页活动横幅','shirt')+group('听力与口语打卡 · 移动端长图节选',row(2,['X110','X112'],'活动长图','shirt'))},
{style:'rabbit',title:'兔年 TO DO 计划',kind:'系列海报',pg:'38',intro:'同一盏灯下，光束变成四种不同的形状。换一组颜色和动作，每只兔子就有了自己的小故事。',keys:['X149','X150'],detail:()=>row(2,['X147','X150','X149','X148'],'兔年系列海报','books')}
];
const table=$('#table'),modal=$('dialog'),content=$('#content');
const num=n=>String(n).padStart(2,'0');
let z=1,lastWork=-1;
function show(i){
 lastWork=i;
 const p=work[i],next=(i+1)%work.length;
 $('#pageNo').textContent=num(i+1)+' / '+num(work.length);
 content.innerHTML='<div class="eyebrow">'+p.kind+'　·　原作第 '+p.pg+' 页</div><h2 id="heading">'+p.title+'</h2><p>'+p.intro+'</p>'+p.detail()+'<button class="next"><span>下一组</span><span>'+work[next].title+' →</span></button>';
 $('.next').onclick=()=>show(next);openSheet();
}
function openSheet(){if(!modal.open)modal.showModal();modal.scrollTop=0;$('.back').focus({preventScroll:true})}
$('.close').onclick=$('.back').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()};
work.forEach((p,i)=>{
 const el=document.createElement('button');el.className='project '+p.style;el.setAttribute('aria-label','查看'+p.title);
 el.innerHTML='<span class="object">'+(p.cover||p.keys.map(k=>picture(k)).join(''))+'</span><span class="desc">'+p.title+'<small>'+p.kind+'</small></span>';
 table.append(el);
 let start=null,moved=false;
 const offset=(k)=>parseFloat(el.style.getPropertyValue(k))||0;
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;moved=false;
  if(document.body.classList.contains('grid'))return;
  start={x:e.clientX,y:e.clientY,dx:offset('--dx'),dy:offset('--dy'),touch:e.pointerType==='touch'};
  el.setPointerCapture(e.pointerId);
 };
 el.onpointermove=e=>{
  if(!start||!e.isPrimary)return;
  const x=e.clientX-start.x,y=e.clientY-start.y;
  if(!moved&&Math.hypot(x,y)<6)return;
  // Let a vertical swipe scroll the page even when it starts over a cover.
  if(!moved&&start.touch&&Math.abs(y)>=Math.abs(x)){start=null;moved=true;return}
  if(!moved){moved=true;el.style.zIndex=++z;el.classList.add('moving')}
  const dx=Math.min(table.clientWidth-el.offsetWidth-el.offsetLeft,Math.max(-el.offsetLeft,start.dx+x)),dy=Math.min(table.clientHeight-el.offsetHeight-el.offsetTop,Math.max(-el.offsetTop,start.dy+y));
  el.style.setProperty('--dx',dx+'px');el.style.setProperty('--dy',dy+'px');
 };
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{start=null;el.classList.remove('moving')};
 el.onclick=e=>{if(!moved||e.detail===0)show(i);moved=false};
});
$('#reset').onclick=()=>{z=1;document.querySelectorAll('.project').forEach(p=>p.removeAttribute('style'))};
let windowWidth=innerWidth;
window.addEventListener('resize',()=>{if(innerWidth!==windowWidth){$('#reset').click();windowWidth=innerWidth}});
function mode(grid){
 document.body.classList.toggle('grid',grid);
 $('#desk').setAttribute('aria-pressed',String(!grid));$('#list').setAttribute('aria-pressed',String(grid));
}
$('#desk').onclick=()=>mode(false);$('#list').onclick=()=>mode(true);
setupNotes();
function setupNotes(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const projectIndex=key=>work.findIndex(project=>project.style===key);
 document.querySelectorAll('[data-work]').forEach(button=>{
  button.onclick=()=>show(projectIndex(button.dataset.work));
 });

 // Give the slider control as soon as someone touches it or tabs to it.
 const input=$('#reveal'),comparison=$('.comparison');
 let manual=false,pending=false;
 function split(value){
  input.value=value;
  comparison.style.setProperty('--split',value+'%');
  input.setAttribute('aria-valuetext','线稿 '+value+'%，完稿 '+(100-value)+'%');
 }
 function scrollReveal(){
  pending=false;
  if(manual||reduced.matches)return;
  const rect=comparison.getBoundingClientRect();
  const y=(rect.top+rect.height/2)/innerHeight;
  const progress=Math.max(0,Math.min(1,(.88-y)/.56));
  const value=Math.round(80-49*progress);
  if(input.valueAsNumber!==value)split(value);
 }
 function requestReveal(){
  if(!pending&&!manual&&!reduced.matches){
   pending=true;requestAnimationFrame(scrollReveal);
  }
 }
 input.onfocus=()=>{manual=true};
 input.oninput=()=>{manual=true;split(input.valueAsNumber)};
 window.addEventListener('scroll',requestReveal,{passive:true});
 window.addEventListener('resize',requestReveal);
 requestReveal();

 const names=['子鼠','丑牛','寅虎','卯兔','辰龙','巳蛇','午马','未羊','申猴','酉鸡','戌狗','亥猪'];
 const strip=$('#prints'),prev=$('#previous-prints'),next=$('#next-prints'),thumb=$('.track span');
 function viewPrint(i){
  lastWork=projectIndex('palace');
  $('#pageNo').textContent=num(i+1)+' / '+names.length;
  content.innerHTML='<div class="print-view"><h2 id="heading" tabindex="-1">'+names[i]+'</h2>'+
   '<div class="print-preview"><button type="button" aria-label="上一张生肖插画">←</button>'+
   picture('X'+(170-i),'圆明园 · '+names[i])+
   '<button type="button" aria-label="下一张生肖插画">→</button></div>'+
   '<button type="button" class="more-work">看完整系列 <span aria-hidden="true">↗</span></button></div>';
  $('.print-preview button:first-child').onclick=()=>viewPrint((i+names.length-1)%names.length);
  $('.print-preview button:last-child').onclick=()=>viewPrint((i+1)%names.length);
  $('.print-view .more-work').onclick=()=>show(projectIndex('palace'));
  openSheet();
  $('#heading').focus({preventScroll:true});
 }
 content.addEventListener('keydown',e=>{
  if(!$('.print-preview'))return;
  if(e.key==='ArrowRight')$('.print-preview button:last-child').click();
  if(e.key==='ArrowLeft')$('.print-preview button:first-child').click();
 });
 names.forEach((name,i)=>{
  const button=document.createElement('button');
  button.type='button';button.className='print';
  button.setAttribute('aria-label','放大查看'+name);
  const img=document.createElement('img');
  img.width=218;img.height=309;img.alt=name;img.loading='lazy';img.draggable=false;
  img.src=art['X'+(170-i)];
  button.append(img);button.onclick=()=>viewPrint(i);strip.append(button);
 });
 function updateStrip(){
  const max=strip.scrollWidth-strip.clientWidth;
  const offset=Math.max(0,Math.min(max,strip.scrollLeft));
  prev.disabled=offset<2;next.disabled=offset>max-2;
  thumb.style.width=(100*strip.clientWidth/strip.scrollWidth)+'%';
  thumb.style.transform='translateX('+(100*offset/strip.clientWidth)+'%)';
 }
 function turn(direction){
  const step=strip.children[1].offsetLeft-strip.children[0].offsetLeft;
  const available=strip.clientWidth-2*parseFloat(getComputedStyle(strip).paddingLeft);
  const count=Math.max(1,Math.floor(available/step));
  strip.scrollBy({left:direction*step*count,behavior:reduced.matches?'auto':'smooth'});
 }
 prev.onclick=()=>turn(-1);
 next.onclick=()=>turn(1);
 strip.addEventListener('scroll',updateStrip,{passive:true});
 window.addEventListener('resize',updateStrip);
 updateStrip();
}
$('#year').textContent=new Date().getFullYear();
$('#surprise').onclick=()=>{
 const choices=work.map((_,i)=>i).filter(i=>i!==lastWork);
 show(choices.length ? choices[Math.floor(Math.random()*choices.length)] : 0);
};
$('#ideas').onclick=()=>{
 const refs=[
 ['Sergio Ramírez Llamas','https://www.sergio.soy/','用作品拼首页。香卡、盒装和真实插画就足够，保留各自的颜色和形状。'],
 ['Tanaya Khadke','https://tanayakhadke.com/','让姓名周围的物件可以拖动。点一下仍能直接看项目，顶部也能切换到整齐的目录。'],
 ['Jackie Zhang','https://jackiezhang.co.za/work','让每个入口长得像项目本身。可以用香卡的轮廓、教材的盒面或一摞插画代替统一封面。'],
 ['Carpenter Collective','https://carpentercollective.com/project/publix-cereal-packaging/','看一套包装如何讲清系列关系。学而思先展示两款盒子，再看侧面、角色与立体书。'],
 ['Hey Studio','https://heystudio.es/project/puzzle-ilustration/','用简短文字和连续大图交代实物。香卡依次看手持比例、两季款式和车内场景。']
 ];
 $('#pageNo').textContent='DESIGN NOTES';
 content.innerHTML='<div class="eyebrow">网站方向试排</div><h2 id="heading">用作品本身做拼贴</h2><p>这版选了七组旧作，先看首页能否让人记住她，再切到目录检查项目是否好找。下方是可以分别借鉴的五个案例。</p>'+refs.map(([name,url,note])=>'<div class="dir"><a target="_blank" rel="noopener noreferrer" href="'+url+'">'+name+' ↗</a><p>'+note+'</p></div>').join('')+'<hr><p>图像取自现有 PDF，部分为局部截取。姓名字样和项目说明为试排示意。新作可以替换首页的一两件代表作，其余项目保留在目录里。</p>';
 openSheet();
};
