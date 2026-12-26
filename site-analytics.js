/* Site analytics: opt-in to Yandex.Metrika, separate from WebStat. */
(() => {
  'use strict';
  const id = 115831770;
  const key = 'yandex-metrica-choice-v1';
  const disableKey = 'disableYaCounter' + id;
  let choice = null, started = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const blocked = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
  window[disableKey] = true;
  function start() {
    if (started || blocked || choice !== 'yes') return;
    started = true;
    window[disableKey] = false;
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for (var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+id,'ym');
    window.ym(id,'init',{ssr:true,clickmap:false,webvisor:false,accurateTrackBounce:true,trackLinks:true,referrer:document.referrer,url:location.origin+location.pathname});
  }
  function ui() {
    if (document.querySelector('[data-site-analytics-ui]')) return;
    const host=document.createElement('div');host.setAttribute('data-site-analytics-ui','');
    host.style.cssText='position:fixed;bottom:max(8px,env(safe-area-inset-bottom));right:8px;z-index:2147483000;max-width:calc(100vw - 16px);';
    const root=host.attachShadow({mode:'open'});
    const style=document.createElement('style');
    style.textContent=':host{font:14px/1.4 system-ui,sans-serif;color:#161616}button{font:inherit;cursor:pointer;color:#171717;background:#fff;border:1px solid #9b9b9b;border-radius:6px;padding:7px 10px}button:focus-visible,a:focus-visible{outline:2px solid #7954c8;outline-offset:2px}.settings{font-size:11px;padding:3px 7px;opacity:.82}.panel{box-sizing:border-box;max-width:355px;width:calc(100vw - 16px);background:#fff;color:#161616;padding:12px 14px;border:1px solid #b9b9b9;border-radius:10px;box-shadow:0 4px 20px #0002}p{margin:0 0 8px}.controls{display:flex;gap:8px;flex-wrap:wrap}.accept,.reject{flex:1}.details{font-size:12px;margin-top:8px}a{color:#33488e}';
    const settings=document.createElement('button');settings.className='settings';settings.type='button';settings.textContent='Настройки статистики';
    const panel=document.createElement('section');panel.className='panel';panel.setAttribute('aria-label','Настройки статистики');
    const title=document.createElement('p');title.textContent='Разрешить Яндекс Метрику?'; title.style.fontWeight='600';
    const note=document.createElement('p');note.textContent='С разрешения посетителя Яндекс получает данные о посещении и использует cookie. Можно отказаться без ограничений доступа к сайту.';
    const own=document.createElement('p');own.className='details';own.textContent='Сайт отдельно использует WebStat (сеансы, просмотры, переходы и общие характеристики устройства) и статистику Cloudflare. WebStat учитывает Do Not Track и Global Privacy Control.';
    const links=document.createElement('p');links.className='details';
    const a=document.createElement('a');a.href='https://yandex.ru/legal/confidential/';a.target='_blank';a.rel='noopener noreferrer';a.textContent='Конфиденциальность Яндекса';links.append(a);
    const controls=document.createElement('div');controls.className='controls';
    const yes=document.createElement('button');yes.type='button';yes.className='accept';yes.textContent='Разрешить';
    const no=document.createElement('button');no.type='button';no.className='reject';no.textContent='Отказаться';
    controls.append(no,yes);panel.append(title,note,own,links,controls);
    function show(open){panel.hidden=!open;settings.hidden=open;}
    function select(next){
      choice=next;try{localStorage.setItem(key,next)}catch(_){}
      if(next==='yes')start();
      else{window[disableKey]=true;if(started){location.reload();return;}}
      show(false);
    }
    if(blocked){yes.disabled=true;note.textContent='Настройки приватности браузера запрещают загрузку Яндекс Метрики.';}
    no.addEventListener('click',()=>select('no'));yes.addEventListener('click',()=>select('yes'));settings.addEventListener('click',()=>show(true));
    root.append(style,settings,panel);document.body.append(host);show(!blocked && choice!=='yes' && choice!=='no');
  }
  start();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui,{once:true});else ui();
})();
