/* WaterWiseKids verified lesson-venue attributes (WWK-WINTER-POOLS-024).
   Only details stated on the listing's own official location page are included (checked 2026-10-12, NJ and PA).
   Missing = not yet confirmed, never "no". Key: "<listing name>|<state>". s: indoor|outdoor|both|unknown, y: year_round|seasonal|unknown. */
(function(){
  'use strict';
  var A={"Aqua-Tots - Clark|NJ":{"d":"2026-10-12","s":"unknown","u":"https://www.aqua-tots.com/clark/","y":"year_round"},"Aqua-Tots - North Bergen|NJ":{"d":"2026-10-12","s":"unknown","u":"https://www.aqua-tots.com/north-bergen/","y":"year_round"},"Bear Paddle Swim School - Marlton|NJ":{"d":"2026-10-12","s":"unknown","u":"https://www.bearpaddle.com/locations/marlton-newjersey-swimming-lessons/","y":"year_round"},"Bear Paddle Swim School - Turnersville|NJ":{"d":"2026-10-12","s":"unknown","u":"https://www.bearpaddle.com/locations/turnersville-newjersey-swimming-lessons/","y":"year_round"},"British Swim School at Echelon Voorhees|NJ":{"d":"2026-10-12","s":"indoor","u":"https://britishswimschool.com/greater-philadelphia-south-jersey/location/echelon-health-and-fitness/","y":"year_round"},"British Swim School at Woodlands Foundation – Wexford|PA":{"d":"2026-10-12","s":"indoor","u":"https://britishswimschool.com/pittsburgh/location/woodlands-foundation-wexford/","y":"year_round"},"Goldfish Swim School - Bethlehem|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/bethlehem/","y":"year_round"},"Goldfish Swim School - Denville|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/denville/","y":"year_round"},"Goldfish Swim School - Edison|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/edison/","y":"year_round"},"Goldfish Swim School - Fox Chapel|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/fox-chapel/","y":"year_round"},"Goldfish Swim School - Langhorne|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/langhorne/","y":"year_round"},"Goldfish Swim School - Livingston|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/livingston/","y":"year_round"},"Goldfish Swim School - Malvern|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/malvern/","y":"year_round"},"Goldfish Swim School - Media|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/media/","y":"year_round"},"Goldfish Swim School - Middletown|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/middletown/","y":"year_round"},"Goldfish Swim School - Mount Laurel|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/mount-laurel/","y":"year_round"},"Goldfish Swim School - Oaks|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/oaks/","y":"year_round"},"Goldfish Swim School - Peters Township|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/peters-township/","y":"year_round"},"Goldfish Swim School - Princeton|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/princeton/","y":"unknown"},"Goldfish Swim School - Springfield|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/springfield/","y":"year_round"},"Goldfish Swim School - Wayne|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/wayne/","y":"year_round"},"Goldfish Swim School - Wexford|PA":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/wexford/","y":"year_round"},"Goldfish Swim School - Wyckoff|NJ":{"d":"2026-10-12","s":"indoor","u":"https://goldfishswimschool.com/wyckoff/","y":"year_round"},"Njswim - Florham Park|NJ":{"d":"2026-10-12","s":"indoor","u":"https://njswim.com/locations/new-jersey/florham-park/","y":"year_round"},"Njswim - Sparta|NJ":{"d":"2026-10-12","s":"indoor","u":"https://njswim.com/locations/new-jersey/sparta/","y":"year_round"}};
  window.WWK_LESSON_ATTRS=A;
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function get(school){return A[(school&&school.name)+'|'+(school&&school.state)]||null;}
  var SET={indoor:'Indoor pool',outdoor:'Outdoor pool',both:'Indoor and outdoor pools'};
  window.wwkLessonAttrData=function(school){var a=get(school);return ' data-pool-setting="'+(a?a.s:'unknown')+'" data-pool-season="'+(a?a.y:'unknown')+'"';};
  window.wwkLessonAttrLine=function(school){var a=get(school);
    if(!a)return '<div class="school-pool-attrs"><strong>Pool:</strong> Indoor/outdoor and season not yet confirmed. Check with the school.</div>';
    var parts=[];parts.push(a.s!=='unknown'?SET[a.s]:'Indoor/outdoor not confirmed');parts.push(a.y==='year_round'?'Year-round lessons':(a.y==='seasonal'?'Seasonal lessons':'Season not confirmed'));
    return '<div class="school-pool-attrs"><strong>Pool:</strong> '+esc(parts.join(' • '))+' <a class="school-pool-src" href="'+esc(a.u)+'" target="_blank" rel="noopener">(per the school\'s location page, checked Oct 2026)</a></div>';};

  function enhance(){
    var wrap=document.querySelector('.wwk-pool-filters'),list=document.getElementById('schoolsList');var total=document.getElementById('schoolCount'),programs=document.querySelector('.v4-program-filters');
    if(!list||(!wrap&&(!total||!programs)))return;
    var suffix=total&&total.textContent.match(/ in .+$/);
    var empty=document.createElement('div'),reset=document.createElement('button');
    if(total&&programs){
      total.setAttribute('role','status');
      empty.hidden=true;
      empty.appendChild(document.createTextNode('No listings match these filters. Some schools have not confirmed program details. '));
      reset.type='button';reset.className='btn btn-primary';
      reset.textContent=wrap?'Clear program and pool filters':'Clear program filter';
      reset.addEventListener('click',function(){
        var all=programs.querySelector('[data-program=""]');
        all.click();
        if(wrap)Array.prototype.forEach.call(wrap.querySelectorAll('[data-pf][aria-pressed="true"]'),function(b){b.click();});
        all.focus();
      });
      empty.appendChild(reset);total.insertAdjacentElement('afterend',empty);
    }
    var st=document.createElement('style');st.textContent='#schoolsList.wwk-f-indoor .school-card:not([data-pool-setting="indoor"]):not([data-pool-setting="both"]),#schoolsList.wwk-f-year .school-card:not([data-pool-season="year_round"]){display:none!important}.wwk-pool-filters{margin:10px 0 4px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}.wwk-pool-filters .wwk-pf{min-height:44px;padding:0 14px;border:1px solid #0369a1;border-radius:999px;background:#fff;color:#0369a1;font-weight:600;font-size:.95rem}.wwk-pool-filters .wwk-pf[aria-pressed="true"]{background:#0369a1;color:#fff}.wwk-pool-filters .wwk-pf-note{flex-basis:100%;font-size:.88rem;color:#4b5563;margin:2px 0 0}.wwk-pool-filters .wwk-pf-status{flex-basis:100%;font-weight:600;font-size:.92rem;margin:0}.school-pool-src{font-size:.85em}';
    if(total&&programs)st.textContent+='@media(max-width:560px){.directory-search,.directory-search .search-controls{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:10px}.directory-search .search-controls,.directory-search #schoolSearch,.directory-search #citySearch,.directory-search .btn{box-sizing:border-box;width:100%!important;min-width:0;min-height:44px;flex:none!important}}';
    document.head.appendChild(st);
    var status=wrap&&wrap.querySelector('.wwk-pf-status');
    if(wrap)wrap.hidden=false;
    function count(){var n=0,t=0;Array.prototype.forEach.call(list.querySelectorAll('.school-card'),function(c){t++;if(!c.hidden&&getComputedStyle(c).display!=='none')n++;});
      if(total&&programs){
        suffix=suffix||total.textContent.match(/ in .+$/);
        var label=t?n+' swim school'+(n===1?'':'s')+' found'+(suffix?suffix[0]:''):'';
        if(total.textContent!==label)total.textContent=label;
        empty.hidden=!(t&&n===0);
      }
      if(status)status.textContent=(list.classList.contains('wwk-f-indoor')||list.classList.contains('wwk-f-year'))?('Showing '+n+' of '+t+' listings with that detail confirmed.'):'';}
    count();
    if(wrap)wrap.addEventListener('click',function(e){var b=e.target.closest('[data-pf]');if(!b)return;var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');list.classList.toggle(b.getAttribute('data-pf'),on);count();});
    if(window.MutationObserver)new MutationObserver(count).observe(list,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhance);else enhance();
})();
