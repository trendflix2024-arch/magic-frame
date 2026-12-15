// Preserve the item numbers from the first showroom for existing wishlists.
const products = [
  {
    name:'매직액자', intro:'화이트와 우드 프레임, 포장 구성 보기', photo:true,
    note:'가로 15cm, 세로 20cm예요. 사진 한 장을 꽉 채우거나 여러 장을 한 면에 모을 수 있어요.',
    choices:'화이트 · 우드 / 사진 한 장 · 콜라주',
    tip:'여러 장을 넣으면 한 컷이 작아져요. 얼굴이 잘 보이는 사진을 골라 편집 화면에서 먼저 맞춰보세요.',
    fan:'공연 사진을 모아 만든 데뷔 기념 액자', team:'동료들이 쓴 손편지와 사진을 담는 퇴직 선물',
    media:[
      ['mirror-on.png','우드 프레임 · 조명을 켠 모습 (연출 예시)'],
      ['mirror-off.png','우드 프레임 · 조명을 끈 모습 (연출 예시)'],
      ['product/white.webp','화이트 프레임의 거울 면'],
      ['product/packed.webp','상자 안쪽과 USB 케이블 예시'],
      ['product/box.webp','띠지를 두른 상자 예시']
    ]
  },
  {
    name:'포토 조명 펜꽂이', intro:'펜꽂이 옆을 사진으로 밝혀요.', photo:true,
    note:'사진을 가로로 길게 놓고 옆에 펜을 꽂는 탁상용 조명이에요.',
    choices:'사진 · 문구 / 충전식 · 전원 연결식',
    tip:'사진 속 사람이 양쪽 끝에 있다면 여백이 더 있는 원본을 추천해요.',
    fan:'생일 카페에서 응원 문구와 사진을 함께 전시할 때', team:'신입 사원 이름과 환영 문구를 담는 웰컴 키트',
    preview:1
  },
  {
    name:'냉장고 포토 마그넷', intro:'불을 끄면 작은 거울이 돼요.', photo:true,
    note:'불을 켜면 거울 자리에 사진이 보여요. 왼쪽과 오른쪽은 한 제품의 점등 전후를 비교한 예시입니다.',
    choices:'사진 맞춤 · 문구 각인',
    tip:'사용할 곳에 자석이 붙는지 먼저 확인해 주세요. 냉장고 문 재질에 따라 달라요.',
    fan:'생일 카페 방문 기념으로 나눠 줄 마그넷', team:'임직원마다 다른 가족사진으로 만드는 선물',
    preview:2
  },
  {
    name:'차량용 포토 조명', intro:'고리에 걸어 두는 작은 조명이에요.', photo:true,
    note:'고리로 매다는 작은 액자예요. 앞뒤에 서로 다른 사진을 넣고 싶다면 양면으로 문의해 주세요.',
    choices:'단면 · 양면 사진',
    tip:'사진 두 장을 고를 때는 앞면과 뒷면을 정해 주세요. 운전 시야를 가리지 않는 위치에 걸어주세요.',
    team:'동호회 이름과 모임 사진을 앞뒤에 담는 기념품', preview:3
  },
  {
    name:'아크릴 지폐저금통', intro:'내 문구로 만든 스티커를 붙여요.',
    note:'낮은 통과 높은 통 두 가지가 있어요. 앞면에 붙일 흰색 글씨 스티커도 주문할 수 있습니다.',
    choices:'높이 15cm · 30cm / 맞춤 문구 10자 이내',
    tip:'투명한 통에 흰 글씨가 붙어요. 뒤에 어두운 물건을 두면 문구가 더 또렷하게 보여요.',
    fan:'콘서트 티켓값을 모으는 저금통', team:'팀 이름을 붙인 저축 챌린지 선물',
    media:[['cash-short.jpg','높이 15cm'],['cash-tall.jpg','높이 30cm'],['product/custom.jpg','맞춤 문구 스티커 예시']]
  },
  {
    name:'리얼 미니 골프 게임', intro:'손잡이를 당기면 골퍼가 스윙해요.',
    note:'손에 쥔 손잡이를 당겨 미니 골퍼를 움직여요. 작은 골프채를 바꿔 끼우고 매트 위 공을 홀에 넣는 게임입니다.',
    choices:'골퍼 색상과 세트 구성 문의',
    tip:'처음 해보신다면 두 번째 영상에서 손잡이 쥐는 법부터 확인해 보세요.',
    team:'행사 부스에서 한 명씩 도전하는 홀인원 게임',
    media:[['product/golf.jpg','미니 골퍼의 스윙','product/swing.mp4'],['product/handle.jpg','손잡이 당기는 법','product/handle.mp4'],['product/parts.png','골프채와 구성품 예시']]
  },
  {
    name:'레트로 포토 블루투스 스피커', intro:'레코드 자리에 사진이 들어가요.', photo:true,
    note:'턴테이블 모양의 블루투스 스피커예요. 둥근 사진이 위쪽에 놓입니다.',
    choices:'사진 · 일러스트 / 본체 색상',
    tip:'사진 모서리가 둥글게 잘려요. 얼굴이나 글자를 가운데로 모아 주세요.',
    fan:'앨범 표지를 담은 발매 기념 굿즈', preview:6
  },
  {
    name:'맞춤 퍼즐 액자', intro:'직접 맞추고 액자에 걸어요.', photo:true,
    note:'사진이나 그림 한 장을 퍼즐로 만들어요. 완성된 채로 선물할지, 받는 분이 직접 맞출지 선택해 주세요.',
    choices:'조각 수 · 프레임 색상 · 조립 여부',
    tip:'하늘이나 벽처럼 같은 색이 넓게 깔린 사진보다 무늬와 색이 다양한 장면이 맞추기 쉬워요.',
    fan:'관객이 한 조각씩 맞추는 공연 포스터',team:'가정의 달에 가족이 함께 맞추는 사진 퍼즐',preview:7
  },
  {
    name:'TV형 포토 블루투스 스피커', intro:'TV 화면에 사진을 넣어요.', photo:true,
    note:'TV 화면 모양의 둥근 테두리 안에 사진이 들어가요. 음악은 블루투스로 연결해서 들어요.',
    choices:'사진 맞춤 / 크림 · 핑크 · 그린 색상 상담',
    tip:'모서리가 둥근 화면이라 인물 주변에 여백이 있는 사진이 좋아요.',
    fan:'공연의 한 장면을 담은 미니 TV', preview:8
  }
];
const order = [2,1,3,7,6,8,4,5,0];
const $ = selector => document.querySelector(selector);
const modal = $('dialog');
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 3.7 13C-3 6.1 6-1 12 6 18-1 27 6.1 20.3 13Z"/></svg>';
const base = location.protocol==='file:' ? 'https://magic-frame-flax.vercel.app' : '';
const route = key => base + '/magic-frame/' + key;
document.querySelectorAll('[data-route]').forEach(a=>{a.href=route(a.dataset.route)});
$('.icon-heart').innerHTML=heart;
const storeKey='fun-picks-v1';
let picks=new Set();
try{
  const ids=JSON.parse(localStorage.getItem(storeKey));
  if(Array.isArray(ids)) picks=new Set(ids.filter(i=>Number.isInteger(i)&&products[i]));
}catch{}
let mode=location.hash==='#photo'?'photo':'all';
let notification;
function announce(text){
  clearTimeout(notification);
  $('#notice').textContent=text;
  notification=setTimeout(()=>{$('#notice').textContent=''},2000);
}
function saveButton(i){
  return '<button class="heart" data-save="'+i+'" aria-label="'+products[i].name+' 찜" aria-pressed="'+picks.has(i)+'">'+heart+'</button>';
}
function thumbnail(i){
  const p=products[i];
  if(i===4)return '<span class="money"><img src="product/custom.jpg" alt="앞면에 지우 대학자금 문구를 붙인 저금통 예시"></span>';
  const src=i===0?'mirror-on.png':p.preview?'gift-'+p.preview+'.jpg':p.media[0][0];
  return '<img src="'+src+'" alt="'+p.name+(p.preview?' 제작 예시':'')+'">'+
    (i===2?'<span class="states"><span>켜짐</span><span>꺼짐</span></span>':'')+
    (i===5?'<span class="movie">▶ 스윙 영상</span>':'');
}
function render(){
  $('#feature').hidden=mode==='saved'||mode==='photo';
  $('#total').textContent=picks.size;
  $('#saved').setAttribute('aria-label','찜한 상품 '+picks.size+'개');
  $('#saved').setAttribute('aria-pressed',String(mode==='saved'));
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(mode===b.dataset.filter)));
  const ids=order.filter(i=>mode==='saved'?picks.has(i):mode==='all'||products[i][mode]);
  const heading=mode==='saved'?'찜한 상품':mode==='photo'?'사진으로 만드는 선물':'상품 둘러보기';
  $('#listing').innerHTML=heading+' <small>'+ids.length+'</small>';
  $('#batch').hidden=mode!=='saved'||ids.length===0;
  const cards=ids.map(i=>{
    const p=products[i];
    const copy=['fan','team'].includes(mode)?p[mode]:p.intro;
    return '<article><button class="item" data-id="'+i+'"><span class="pic">'+thumbnail(i)+'</span><strong>'+p.name+'</strong><span class="desc">'+copy+'</span></button>'+saveButton(i)+'</article>';
  });
  $('#grid').dataset.mode=mode;
  $('#grid').innerHTML=cards.join('')||'<div class="empty">마음에 드는 상품의 하트를 눌러 보세요.<br><button data-all>전체 상품 보기 →</button></div>';
}
function save(i){
  picks.has(i)?picks.delete(i):picks.add(i);
  try{localStorage.setItem(storeKey,JSON.stringify([...picks]))}catch{}
  if(mode==='saved')render();
  else {
    $('#total').textContent=picks.size;
    $('#saved').setAttribute('aria-label','찜한 상품 '+picks.size+'개');
  }
  document.querySelectorAll('[data-save="'+i+'"]').forEach(b=>b.setAttribute('aria-pressed',String(picks.has(i))));
  if(!modal.open){
    if(mode==='saved')($('#grid .heart')||$('[data-all]'))?.focus({preventScroll:true});
    announce(picks.has(i)?'찜한 상품에 담았어요.':'찜에서 뺐어요.');
  }
}
function filter(next){
  mode=next;
  render();
  if(!$('#feature').hidden&&next==='all'&&location.hash==='#photo')window.scrollTo(0,0);
  else $('#catalog').scrollIntoView();
}
$('#saved').onclick=()=>filter(mode==='saved'?'all':'saved');
$('nav').onclick=e=>{
  const b=e.target.closest('[data-filter]');
  if(b)filter(b.dataset.filter);
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-save'))save(Number(b.dataset.save));
  if(b.hasAttribute('data-id'))product(Number(b.dataset.id));
  if(b.hasAttribute('data-all'))filter('all');
});
$('#more').onclick=()=>product(0);
function show(content){
  $('#detail').innerHTML=content;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{$('#detail').replaceChildren()});
function product(i){
  const p=products[i];
  const media=p.media||[['gift-'+p.preview+'.jpg','제작 예시']];
  const thumbs=media.length>1?'<div class="thumbs">'+media.map(([src,caption,movie],n)=>
    '<button data-n="'+n+'" aria-label="'+caption+'"><img alt="" src="'+src+'">'+(movie?'<span>▶</span>':'')+'</button>').join('')+'</div>':'';
  const occasions=[['fan','팬미팅'],['team','기업·행사']].filter(([key])=>p[key]).map(([key,label])=>'<dt>'+label+'</dt><dd>'+p[key]+'</dd>').join('');
  show('<div class="product"><div class="album"><div id="focus"></div>'+thumbs+'<p id="caption"></p></div>'+
    '<div class="copy"><h2 id="title">'+p.name+'</h2><p>'+p.note+'</p>'+
    '<dl><dt>선택 사항</dt><dd>'+p.choices+'</dd>'+occasions+'</dl><p>'+p.tip+'</p>'+
    (i===0?'<a class="edit" href="'+route('preview')+'">내 사진으로 편집해 보기 ↗</a>':'')+
    '<div class="actions"><button id="contact" class="solid">구매·제작 문의</button>'+saveButton(i)+'</div></div></div>');
  function select(n){
    const [src,caption,movie]=media[n];
    $('#focus').innerHTML=movie?'<video controls playsinline muted preload="none" poster="'+src+'" src="'+movie+'" aria-label="'+caption+'"></video>':'<img src="'+src+'" alt="'+caption+'">';
    $('#caption').textContent=p.preview?'사진은 AI로 만든 제작 예시입니다.':caption;
    document.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.n===n)));
  }
  select(0);
  if(thumbs)$('.thumbs').onclick=e=>{const b=e.target.closest('button');if(b)select(+b.dataset.n)};
  $('#contact').onclick=()=>ask([i],['fan','team'].includes(mode),i);
}
function ask(ids=[],bulk=false,back=null){
  const names=ids.map(i=>products[i].name).join(', ');
  // Messages stay in the browser until the customer opens a channel.
  const drafts=[
    ['안녕하세요. '+(names||'상품')+' 구매 문의드려요.','수량: ','원하는 옵션: ','궁금한 점: '].join('\n'),
    ['안녕하세요. 단체 제작 문의드려요.','상품: '+names,'행사 또는 용도: '+(ids.length===1&&ids[0]===0?idea:''),'수량: ','받아야 하는 날짜: ','사진·문구 종류와 포장 요청: '].join('\n')
  ];
  show('<div class="request"><h2 id="title">구매·제작 문의</h2>'+
    '<div class="choice"><button>개인 구매</button><button>단체 제작</button></div>'+
    '<p>아는 내용만 적어 주세요. 내용을 복사한 뒤 카카오톡 상담창에 붙여 넣고 보내 주세요.</p>'+
    '<textarea aria-label="문의 문안" rows="6" maxlength="1000"></textarea>'+
    '<button id="copy">내용 복사</button><a class="kakao" href="https://pf.kakao.com/_aGLExj/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담 열기 ↗</a>'+
    '<a id="mail">이메일로 문의하기 ↗</a>'+(back!==null?'<button id="return">← 상품으로 돌아가기</button>':'')+'</div>');
  const msg=$('textarea');
  const buttons=[...document.querySelectorAll('.choice button')];
  let index=Number(bulk);
  function update(){
    drafts[index]=msg.value;
    $('#copy').textContent='내용 복사';
    $('#mail').href='mailto:fms211215@gmail.com?subject='+encodeURIComponent((names||'펀스마켓')+' '+buttons[index].textContent+' 문의')+'&body='+encodeURIComponent(msg.value);
  }
  function choose(n){
    index=n;
    $('.kakao').textContent=n?'카카오톡 단체 견적 상담 ↗':'카카오톡 구매 상담 ↗';
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    msg.value=drafts[n];
    update();
  }
  buttons.forEach((b,n)=>b.onclick=()=>choose(n));
  choose(index);
  msg.oninput=update;
  $('#copy').onclick=async e=>{
    const b=e.currentTarget;
    try{await navigator.clipboard.writeText(msg.value);b.textContent='복사했어요'}
    catch{msg.select();b.textContent='선택한 내용을 직접 복사해 주세요'}
  };
  if(back!==null)$('#return').onclick=()=>product(back);
}
$('.ask').onclick=()=>ask([],['team','fan'].includes(mode));
const idea=(new URLSearchParams(location.search).get('idea')||'').replace(/[^가-힣0-9 ·]/g,'').slice(0,30);
$('#quote').onclick=()=>ask(idea?[0]:[],true);
$('#batch').onclick=()=>ask([...picks],true);
render();
