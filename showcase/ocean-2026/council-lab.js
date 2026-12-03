"use strict";

const concepts = [["Морская карта","Световой импульс идёт по маршруту и зажигает буи. Каждый буй отвечает за одно направление Совета.","Ближе всего к морскому стилю сайта."],["Бортовой журнал","Четыре карточки по очереди выезжают из журнала и складываются в сетку. На каждой появляется отметка о задаче.","Если хочешь, чтобы суть считывалась сразу."],["Осьминог Совета","Восемь щупалец мягко колышутся. Световой сигнал доходит до меток и запускает кольца. Осьминог покачивается и моргает, вокруг него всплывают пузырьки.","Отсылка к осьминогу на логотипе Студсовета."],["Радар идеи","Луч сканирует экран. Когда луч проходит через сектор, там вспыхивает точка и проявляется подпись.","Больше технологичного настроения."],["Из искры в проект","По линии проходит одна искра, последовательно раскрывая этапы от вопроса до рассказа о результате.","Показывает, как развивается конкретная инициатива."],["Морской прилив","Две полупрозрачные волны идут навстречу друг другу. Разные направления подсвечиваются в такт приливу.","Самая спокойная анимация."],["Клубок связей","Связи между направлениями по очереди прорисовываются. В центре собирается общая идея.","Хорошо передаёт совместную работу."],["Четыре окна","В каждом окне своё движение: курсор находит ответ, орбита вращается, календарь перелистывается, заголовки набираются.","Подходит, если хочется больше разных микродвижений."],["Маяк","Луч маяка проходит над волнами и по очереди освещает четыре точки на берегу.","Продолжает историю фотографии маяка на главной."],["Сигнал на берег","Из центра расходятся волны. Когда волна достигает направления, возле него появляется короткое кольцо.","Простой рисунок, который хорошо читается на телефоне."]];
const names = ["Помощь", "Наука", "События", "Медиа"];
const colors = ["#7de5d9", "#84c7ff", "#ffd08a", "#dbb5ff"];
const W = 720;
const H = 352;
const TAU = 2 * Math.PI;
const active = (t, i, duration = 2) => Math.floor(t / duration) % 4 === i;
const phase = (t, length) => (t % length) / length;

function path(ctx, points, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
}
function dot(ctx, x, y, radius, color, fill = true) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.fillStyle = ctx.strokeStyle = color;
  if (fill) ctx.fill();
  else { ctx.lineWidth = 1.5; ctx.stroke(); }
}
function label(ctx, text, x, y, color = "#eaf8fb", size = 17, align = "center") {
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.font = size + "px Ubuntu, system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}
function box(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 9);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.3; ctx.stroke(); }
}
function backdrop(ctx, glow = "#17596b") {
  const g = ctx.createRadialGradient(510, 28, 20, 385, 150, 480);
  g.addColorStop(0, glow);
  g.addColorStop(1, "#081e32");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}
function wave(ctx, y, offset, color, width = 2) {
  path(ctx, Array.from({length: 73}, (_, i) => [i * 10, y + 11 * Math.sin(i / 9 + offset)]), color, width);
}
function signal(ctx, points, progress) {
  const p = (points.length - 1) * Math.min(.9999, progress);
  const i = Math.floor(p), a = points[i], b = points[i + 1];
  const x = a[0] + (b[0] - a[0]) * (p - i);
  const y = a[1] + (b[1] - a[1]) * (p - i);
  dot(ctx, x, y, 12, "#9cffe644");
  dot(ctx, x, y, 5, "#dcfff6");
}
function chart(ctx, t) {
  backdrop(ctx, "#196e7b");
  for (let i = 0; i < 8; i++) wave(ctx, 22 + i * 43, i * .48, "#68cadd35", 1);
  const points = [[94,211],[274,118],[456,200],[625,120]];
  ctx.setLineDash([4,7]); path(ctx, points, "#8ee5da", 2); ctx.setLineDash([]);
  points.forEach(([x,y], i) => {
    const lit = Math.abs(phase(t, 8) * 3 - i) < .34;
    dot(ctx,x,y,lit ? 16 : 11,colors[i],false); dot(ctx,x,y,5,colors[i]);
    label(ctx,names[i],x,y+31);
  });
  signal(ctx, points, phase(t, 8));
}
function logbook(ctx, t) {
  backdrop(ctx);
  box(ctx, 75, 53, 570, 246, "#d8f0ea");
  path(ctx, [[355,62],[355,289]], "#78aaa8");
  names.forEach((name,i) => {
    const p = Math.max(0,Math.min(1,(t % 8 - i * .42) / .65));
    const x = 97 + (i%2)*278 - (1-p)*18;
    const y = 91 + Math.floor(i/2)*95;
    ctx.globalAlpha = .25 + p*.75;
    box(ctx,x,y,247,74,"#f5fffb","#6aaea9");
    label(ctx,name,x+17,y+25,"#09394d",19,"left");
    label(ctx,["Принять вопрос","Собрать команду","Подготовить встречу","Рассказать о проекте"][i],x+17,y+51,"#3a6172",13,"left");
    if(p===1) label(ctx,"✓",x+223,y+27,"#0b7772",19);
    ctx.globalAlpha = 1;
  });
}
function octopus(ctx, t) {
  backdrop(ctx, "#285377");
  const labels = ["Права студентов","Учёба и быт","Проектные школы","Наставничество","Наука","Мероприятия","Медиа","Волонтёрство"];
  const armColors = ["#8be5df","#9fc5ff","#ffce8f","#cbb5f7","#9ce7c1","#ffce8f","#9fc5ff","#cbb5f7"];
  for (let j=0;j<7;j++) {
    const p=phase(t+j*.83,5.8);
    ctx.globalAlpha = Math.sin(p*Math.PI)*.42;
    dot(ctx,263+j*30+5*Math.sin(p*TAU),253-(j%3)*35-p*70,2+(j%3),"#b1f6ee",false);
  }
  ctx.globalAlpha=1;
  labels.forEach((name,i) => {
    const left = i < 4;
    const lane = i % 4;
    const x = left ? 200 : 520;
    const y = 61 + lane * 75;
    const start = left ? 327 - lane * 5 : 393 + lane * 5;
    const points = Array.from({length:32}, (_,j) => {
      const p = j / 31;
      return [start + (x-start)*p, 195 + lane*12 + (y-195-lane*12)*p + Math.sin(Math.PI*p)*(Math.sin(t*1.4+i)*11)];
    });
    path(ctx, points, armColors[i], 5);
    const progress=phase(t+i*.35,3.8);
    signal(ctx, points, progress);
    dot(ctx,x,y,5,armColors[i]);
    if(progress>.87){ctx.globalAlpha=(1-progress)*5;dot(ctx,x,y,8+(progress-.87)*55,armColors[i],false);ctx.globalAlpha=1;}
    label(ctx,name,x+(left?-12:12),y,"#eaf8fb",18,left?"right":"left");
  });
  ctx.save();ctx.translate(360,182-4*Math.sin(t*TAU/5));ctx.rotate(.022*Math.sin(t*TAU/5));ctx.translate(-360,-182);
  dot(ctx,360,182,59,"#b2eee9");
  const blink = phase(t,4.7)>.94;
  for(const x of [338,382]) if(blink) path(ctx,[[x-5,179],[x+5,179]],"#193a53",2);
  else dot(ctx,x,179,5,"#193a53");
  label(ctx,"СС ИМО",360,210,"#193a53",16);
  ctx.restore();
}
function radar(ctx, t) {
  backdrop(ctx,"#21546b");
  const cx=360, cy=174, angle=t*.95;
  [38,75,112,144].forEach(r=>dot(ctx,cx,cy,r,"#68cadd56",false));
  path(ctx,[[cx-144,cy],[cx+144,cy]],"#68cadd48");
  path(ctx,[[cx,cy-144],[cx,cy+144]],"#68cadd48");
  for(let j=0;j<30;j++) {
    ctx.strokeStyle="rgba(112,255,216,"+(.68*(1-j/30)).toFixed(3)+")";
    ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+144*Math.cos(angle-j*.024),cy+144*Math.sin(angle-j*.024));ctx.stroke();
  }
  names.forEach((n,i)=>{
    const a=-2.42+i*Math.PI/2;
    const x=cx+119*Math.cos(a),y=cy+119*Math.sin(a);
    const behind=(angle-a+TAU*999)%TAU;
    const lit=behind<.85;
    dot(ctx,x,y,lit?11:5,colors[i],lit);
    label(ctx,n,x+(x<cx?-22:22),y,lit?"#fff":"#acd2df",16,x<cx?"right":"left");
  });
}
function pipeline(ctx, t) {
  backdrop(ctx,"#236578");
  const points=[[89,175],[269,175],[450,175],[630,175]];
  const current=phase(t,8);
  path(ctx,points,"#68a9b5",3);
  signal(ctx,points,current);
  ["Вопрос","Команда","Событие","Итог"].forEach((name,i)=>{
    const [x,y]=points[i], done=current>=i/3;
    dot(ctx,x,y,done?16:10,colors[i],done);
    label(ctx,name,x,y+39,done?"#f0fffd":"#a3bfce");
  });
  label(ctx,"От инициативы до результата",360,74,"#bce8e9",22);
}
function tide(ctx,t) {
  backdrop(ctx,"#146477");
  for(let i=0;i<2;i++){
    const offset=t*(i?-.85:1), y=162+i*42;
    ctx.beginPath();ctx.moveTo(0,H);
    for(let x=0;x<=W;x+=8)ctx.lineTo(x,y+19*Math.sin(x/84+offset));
    ctx.lineTo(W,H);ctx.closePath();
    ctx.fillStyle=i?"#41c7ef3b":"#4beac448";ctx.fill();
    wave(ctx,y,offset,"#a4f1eb7b",2);
  }
  names.forEach((n,i)=>{
    const x=110+i*166;
    const y=113+11*Math.sin(t+x/100);
    dot(ctx,x,y,6,colors[i]);
    label(ctx,n,x,y-26);
  });
}
function network(ctx,t) {
  backdrop(ctx,"#254d72");
  const center=[360,176], nodes=[[132,95],[585,95],[132,257],[585,257]];
  nodes.forEach(([x,y],i)=>{
    const p=Math.max(0,Math.min(1,(t%8-i*.65)/1.2));
    path(ctx,[[x,y],[x+(360-x)*p,y+(176-y)*p]],colors[i],2);
    dot(ctx,x,y,8,colors[i]);
    label(ctx,names[i],x,y+(y<176?-25:25));
  });
  dot(ctx,...center,48,"#163d58");
  dot(ctx,...center,48,"#89e1d8",false);
  label(ctx,"Идея",...center,"#e8fffa",23);
}
function windows(ctx,t) {
  backdrop(ctx);
  names.forEach((n,i)=>{
    const x=57+(i%2)*310, y=57+Math.floor(i/2)*127;
    box(ctx,x,y,295,111,"#0a2b44",active(t,i)?"#a3f5e4":"#4d8297");
    label(ctx,n,x+18,y+25,colors[i],17,"left");
    const z=t*.9+i;
    if(i===0){
      for(let j=0;j<3;j++) path(ctx,[[x+22,y+52+j*14],[x+116,y+52+j*14]],"#80b6c6");
      dot(ctx,x+134,y+52+(Math.floor(z)%3)*14,5,colors[i]);
    }else if(i===1){
      dot(ctx,x+118,y+69,24,"#84c7ff77",false);dot(ctx,x+118,y+69,6,colors[i]);
      dot(ctx,x+118+24*Math.cos(z*2),y+69+24*Math.sin(z*2),5,"#fff");
    }else if(i===2){
      const day=Math.floor(z)%7+1;
      box(ctx,x+24,y+47,56,43,"#f0c584");label(ctx,String(day),x+52,y+70,"#203450",22);
    }else{
      label(ctx,"Полевой дневник".slice(0,3+Math.floor(z*3)%14),x+22,y+74,colors[i],16,"left");
    }
  });
}
function lighthouse(ctx,t) {
  backdrop(ctx,"#23557d");
  const x=121,y=111,a=.04+.24*Math.sin(t*.9)+.17;
  const g=ctx.createLinearGradient(x,y,660,300);
  g.addColorStop(0,"#ffdc9adb");g.addColorStop(1,"#ffdc9a00");
  ctx.beginPath();ctx.moveTo(x,y);
  ctx.lineTo(x+670*Math.cos(a-.14),y+670*Math.sin(a-.14));
  ctx.lineTo(x+670*Math.cos(a+.14),y+670*Math.sin(a+.14));ctx.closePath();
  ctx.fillStyle=g;ctx.fill();
  for(let i=0;i<5;i++)wave(ctx,212+i*29,t*.65+i*.8,"#629fb97f");
  path(ctx,[[65,257],[90,254],[103,125],[137,125],[150,254],[193,259]],"#b3e0e5",4);
  box(ctx,x-21,y-13,42,25,"#ffe2a0");
  names.forEach((n,i)=>{
    const px=263+i*110, py=169+i*20;
    const lit=Math.abs(Math.atan2(py-y,px-x)-a)<.15;
    dot(ctx,px,py,lit?10:5,colors[i]);
    label(ctx,n,px,py+32,lit?"#fff":colors[i],15);
  });
}
function shore(ctx,t) {
  backdrop(ctx,"#105668");
  const cx=360,cy=175,nodes=[[177,105],[542,105],[177,248],[542,248]],radius=phase(t,4.4)*270;
  for(let i=0;i<3;i++){
    const r=(radius+i*90)%270;
    dot(ctx,cx,cy,r,"rgba(132,231,216,"+(1-r/270).toFixed(3)+")",false);
  }
  dot(ctx,cx,cy,16,"#97f1e1");
  nodes.forEach(([x,y],i)=>{
    const lit=Math.abs(Math.hypot(x-cx,y-cy)-radius)<24;
    if(lit)dot(ctx,x,y,17,colors[i],false);
    dot(ctx,x,y,6,colors[i]);
    label(ctx,names[i],x,y+(y<cy?-26:26));
  });
}

const renderers = [chart,logbook,octopus,radar,pipeline,tide,network,windows,lighthouse,shore];
const byId = id => document.getElementById(id);
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
let paused = motionPreference.matches;
let elapsed = 1.4, last = 0, frame = 0;
let selection = [0, 8];
const contexts = ["a","b"].map(key => byId("art-"+key).getContext("2d"));

function paint() {
  contexts.forEach((ctx, i) => {
    if (ctx && (i===0 || byId("compare").checked)) renderers[selection[i]](ctx, elapsed);
  });
}
function tick(now) {
  frame=0;
  if(paused || document.hidden) return;
  if(last) elapsed += Math.min(.05,(now-last)/1000)*Number(byId("speed").value);
  last=now;
  paint();
  frame=requestAnimationFrame(tick);
}
function play() {
  if(frame) cancelAnimationFrame(frame);
  frame=0;
  last=0;
  byId("motion").setAttribute("aria-pressed",String(paused));
  byId("motion").textContent=paused ? "Продолжить" : "Пауза";
  paint();
  if(!paused&&!document.hidden) frame=requestAnimationFrame(tick);
}
function show() {
  ["a","b"].forEach((key,i)=>{
    const [title,description,note]=concepts[selection[i]];
    byId("title-"+key).textContent=title;
    byId("desc-"+key).textContent=description;
    byId("note-"+key).textContent=note;
  });
  document.querySelectorAll("[data-scene]").forEach(button=>button.setAttribute("aria-pressed",String(Number(button.dataset.scene)===selection[0])));
  byId("preview-b").hidden=!byId("compare").checked;
  document.querySelector(".previews").classList.toggle("compare",byId("compare").checked);
  paint();
}
document.querySelectorAll("[data-scene]").forEach(button=>button.addEventListener("click",()=>{selection[0]=Number(button.dataset.scene); elapsed=paused?1.4:0;show();}));
byId("choose-b").addEventListener("change",e=>{selection[1]=Number(e.target.value);show();});
byId("compare").addEventListener("change",show);
byId("restart").addEventListener("click",()=>{elapsed=0;last=0;paint();});
byId("motion").addEventListener("click",()=>{paused=!paused;play();});
motionPreference.addEventListener("change",e=>{paused=e.matches;play();});
document.addEventListener("visibilitychange",play);
show();
play();
