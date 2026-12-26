/* WebStat remains independent; external analytics uses individual opt-in. */
(() => {
  'use strict';
  const id=115831770, gid='G-FNPM980C8J', yKey='yandex-metrica-choice-v1', gKey='google-analytics-choice-v1';
  const yDisable='disableYaCounter'+id, gDisable='ga-disable-'+gid;
  let y=null,g=null,yStarted=false,gStarted=false;
  try {y=localStorage.getItem(yKey);g=localStorage.getItem(gKey);}catch(_){}
  const blocked=navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  window[yDisable]=true;window[gDisable]=true;
  function safeURL(value){try{const u=new URL(value);return /^https?:$/.test(u.protocol)?u.origin+u.pathname:'';}catch(_){return '';}}
  function startY(){
    if(yStarted||blocked||y!=='yes')return;
    yStarted=true;window[yDisable]=false;
    (function(m,e,t,r,i,k,a){
      m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
      m[i].l=1*new Date();
      for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r)return;}
      k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a);
    })(window,document,'script','https://mc.yandex.ru/metrika/tag.js?id='+id,'ym');
    window.ym(id,'init',{ssr:true,clickmap:false,webvisor:false,accurateTrackBounce:true,trackLinks:true,referrer:safeURL(document.referrer),url:location.origin+location.pathname});
  }
  function startG(){
    if(gStarted||blocked||g!=='yes')return;
    gStarted=true;window[gDisable]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('set','ads_data_redaction',true);
    window.gtag('js',new Date());
    window.gtag('config',gid,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:safeURL(document.referrer)});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+gid;document.head.append(s);
  }
  function ui(){
    if(document.querySelector('[data-site-analytics-ui]'))return;
    const host=document.createElement('div');host.setAttribute('data-site-analytics-ui','');
    host.style.cssText='position:fixed;bottom:max(8px,env(safe-area-inset-bottom));right:8px;z-index:2147483000;max-width:calc(100vw - 16px);';
    const root=host.attachShadow({mode:'open'});
    const style=document.createElement('style');
    style.textContent=':host{font:14px/1.4 system-ui,sans-serif;color:#161616}button{font:inherit;cursor:pointer;color:#171717;background:#fff;border:1px solid #9b9b9b;border-radius:6px;padding:7px 10px}button:focus-visible,a:focus-visible,input:focus-visible{outline:2px solid #7954c8;outline-offset:2px}.settings{font-size:11px;padding:3px 7px;opacity:.82}.panel{box-sizing:border-box;max-width:355px;width:calc(100vw - 16px);max-height:calc(100dvh - 24px);overflow:auto;background:#fff;color:#161616;padding:12px 14px;border:1px solid #b9b9b9;border-radius:10px;box-shadow:0 4px 20px #0002}p{margin:0 0 8px}.controls{display:flex;gap:8px;flex-wrap:wrap}.controls button{flex:1}.details{font-size:12px;margin-top:8px}a{color:#33488e}label{display:flex;align-items:center;gap:7px;margin:6px 0}input{width:16px;height:16px}';
    const settings=document.createElement('button');settings.className='settings';settings.type='button';settings.textContent='Настройки статистики';
    const panel=document.createElement('section');panel.className='panel';panel.setAttribute('aria-label','Настройки статистики');
    const title=document.createElement('p');title.textContent='Настройки статистики';title.style.fontWeight='600';
    const note=document.createElement('p');note.textContent='Яндекс и Google с вашего разрешения используют cookie и данные о посещениях, устройствах и взаимодействиях для статистики. Отказ не ограничивает доступ к сайту.';
    function check(label,value){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.checked=value==='yes'&&!blocked;c.disabled=blocked;l.append(c,document.createTextNode(label));return [l,c];}
    const [yl,yc]=check('Яндекс Метрика',y),[gl,gc]=check('Google Analytics',g);
    const own=document.createElement('p');own.className='details';own.textContent='Сайт отдельно использует WebStat (сеансы, просмотры, переходы и общие характеристики устройства) и статистику Cloudflare. WebStat учитывает Do Not Track и Global Privacy Control.';
    const links=document.createElement('p');links.className='details';
    function link(url,txt){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=txt;return a;}
    links.append(link('https://yandex.ru/legal/confidential/','Конфиденциальность Яндекса'),document.createTextNode(' · '),link('https://policies.google.com/technologies/partner-sites?hl=ru','Как Google использует данные'));
    const controls=document.createElement('div');controls.className='controls';
    function button(txt,fn){const b=document.createElement('button');b.type='button';b.textContent=txt;b.addEventListener('click',fn);return b;}
    function show(open){panel.hidden=!open;settings.hidden=open;}
    function save(nextY,nextG){
      const revoked=(yStarted&&nextY!=='yes')||(gStarted&&nextG!=='yes');
      y=nextY;g=nextG;
      try{localStorage.setItem(yKey,y);localStorage.setItem(gKey,g);}catch(_){}
      if(y!=='yes')window[yDisable]=true;
      if(g!=='yes')window[gDisable]=true;
      yc.checked=y==='yes'&&!blocked;gc.checked=g==='yes'&&!blocked;
      if(revoked){location.reload();return;}
      startY();startG();show(false);
    }
    const reject=button('Отказаться',()=>save('no','no')),selected=button('Сохранить',()=>save(yc.checked?'yes':'no',gc.checked?'yes':'no')),accept=button('Разрешить оба',()=>save('yes','yes'));
    if(blocked){accept.disabled=true;note.textContent='Настройки приватности браузера запрещают загрузку Яндекс Метрики и Google Analytics.';}
    controls.append(reject,selected,accept);panel.append(title,note,yl,gl,own,links,controls);
    settings.addEventListener('click',()=>show(true));root.append(style,settings,panel);document.body.append(host);
    show(!blocked&&(!['yes','no'].includes(y)||!['yes','no'].includes(g)));
  }
  startY();startG();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui,{once:true});else ui();
})();
