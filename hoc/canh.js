// Cảnh giấy cắt nhiều lớp. Mọi số đo bằng cm: [món, x giữa, y từ sàn, z ra sau, rộng, cao (bỏ trống thì theo ảnh)]
const TL={htghe:0.752,htban:0.502,htbuc:1.564,htden:0.476,htrem:0.882,htsan:0.683,xvin:0.796,xvmay:0.842,xvban:0.788,xvden:1.276,xvke:1.008,xvbang:0.804,lscay:1.346,lsghe:0.458,lsban:0.597,lstranh:0.724,lscua:0.838,lstu:1.058,lngio:1.146,lnco:0.916,lngiay:1.009,lnban:1.112,lntu:1.275,lnnon:1.166,lncui:1.207,lngom:1.244,dhquay:0.78,dhhang:0.26,dhxe:0.377,dhghe:0.691,dhden:2.615,dhtin:0.864,dhphuong:0.868,dhnha:0.823,ttthung:0.824,ttro:0.851,ttgia:0.902,ttnoi:0.847,dlluong:0.329,dlxe:0.703,dlrom:0.993,dltuong:0.377,dlcong:0.84,dlcau:1.193,dlchuoi:1.135,dlnha:0.685,ttcay:1.13,ttkhay:0.799,ttlich:1.276,tthanh:1.624,chobao:0.953,choxe:0.671,chothung:1.065,choganh:0.72,chocot:1.479,choqua:0.952,chorau:0.973,chokhoai:0.955,hlday:0.536,hlcay:1.551,hlcot:3.071,hllan:0.221,hltu:1.393,hltin:0.918,hlso:0.921,hlcua:1.398,diakhoai:.691,bpbep:0.907,bptu:1.8,bpsay:1.156,bpban:0.599,bpchan:1.112,bpke:0.947,tnban:0.668,tncan:1.286,tntu:1.158,tnbon:0.881,tnsay:0.829,tnghe:1.35,vunha:0.881,vuke:1.014,vubao:1.077,vubinh:0.819,vuchau:0.492,vuxe:0.716,chke:1.191,chquay:0.653,chgio:0.833,chtu:0.78,chcan:1.319,chhien:0.405,ctban:.564,ctbang:.722,ctcay:1.200,ctchong:.661,ctcot:1.958,ctden:1.111,ctdua:.650,ctke:1.116,ctkhay:.594,ctkinh:.497,ctmat:1.308,ctnuoc:2.354,ctquay:.443,ctthung:.584,cttu:.716,gdban:.431,gdbang:.546,gdbuc:1.251,gdchieu:.817,gdcua:.669,gddong:1.017,gdghim:.706,gdman:.798,gdsach:.517,quay:.421,tukinh:.562,tumat:2.138,bep:.75,ke:1.58,cuaso:.704,bandai:.4,banvuong:.89,gdo:1.34,gvang:1.34,gxanh:1.34,ghebang:.288,gao:1.05,thungrac:1.27,caycanh:1.21,treomuoi:.676,treochao:.753,noicom:.941,noicanh:.834,chao:1.34,bat:.97,dia:.71,ongdua:1.63,chai:.91,khaycom:.72,thot:.81,ro:.83,bangden:.787,den:1.535,dongho:1.03,quat:.983,tranh:.957,kegiavi:.709,maibat:.182,xedap:.657,cay:1.32,ghexoay:1.326,bangtrang:1.207,bangghim:.653,kesach:1.513,tuthap:.514,laptop:.68,sachbut:.57,cuaso2:.55};
const CB=(x,z,g,w=150)=>[[g[0],x-48,0,z+34,34],[g[1],x+44,0,z+38,34],['bandai',x,0,z,w,74],['ongdua',x-22,74,z-2,9],['chai',x+10,74,z-2,20],[g[2],x-62,0,z-30,34],[g[3],x+60,0,z-34,34]];
const PH={
 quan:{r:760,s:430,h:300,m:'quan',v:[
  ['cuaso',-262,112,428,150],['bangden',-112,176,428,92],['treomuoi',22,176,426,96],['treochao',140,166,426,104],['kegiavi',262,150,424,104],['dongho',352,214,428,36],['quat',345,120,424,44],
  ['tumat',-330,0,398,70],['gao',-258,0,392,48],['bep',40,0,396,124,86],['noicanh',12,84,388,40],['chao',74,84,388,30],['ke',188,0,398,108],['caycanh',338,0,392,70],
  ['quay',-6,0,290,300,96],['tukinh',-76,95,286,112],['noicom',34,95,286,42],['bat',74,95,284,24],['dia',104,95,284,28],['ro',134,95,280,30],
  ['den',-170,226,250,46],['den',10,226,250,46],['den',190,226,250,46],
  ...CB(-205,175,['gdo','gvang','gxanh','gdo']),...CB(215,190,['gvang','gxanh','gdo','gvang']),['thungrac',345,0,300,40],['tranh',-352,176,428,52],['caycanh',-352,0,230,66]]},
 cantin:{r:900,s:470,h:310,m:'cantin',v:[
  ['ctkinh',-262,96,468,300],['ctbang',10,186,466,100],['ctbang',262,186,466,100],['dongho',-60,222,466,34],
  ['ctmat',385,0,430,84],['ctke',-398,0,420,96],['ctquay',150,0,340,290,94],['cttu',136,93,334,130],['ctchong',222,93,330,34],['ctdua',264,93,330,34],
  ['ctden',-230,226,240,46],['ctden',20,226,240,46],['ctden',235,226,240,46],
  ['ctban',-250,0,250,150],['ctban',-20,0,225,150],['ctkhay',-268,82,240,28],['ctkhay',0,82,215,28],['ctthung',300,0,250,96],['ctnuoc',-120,0,430,42],['ctcay',-410,0,240,66]]},
 lop:{r:860,s:450,h:310,m:'lop',v:[
  ['gdbang',-30,96,448,330],['gddong',190,218,448,36],['gdghim',300,112,448,140],['gdcua',-335,70,448,130],['gdbuc',150,0,372,84],['kesach',350,0,420,110],['ctcay',-300,0,400,58],
  ['gdchieu',0,238,200,54],['gdban',-190,0,236,250],['gdban',150,0,220,250],['gdsach',-150,72,226,44],['gdsach',200,72,210,44],['ctcay',385,0,250,70]]},
 phong:{r:760,s:430,h:300,m:'phong',v:[
  ['cuaso2',-215,104,428,210],['bangghim',18,122,428,150],['dongho',118,212,428,34],['kesach',214,0,398,126],['tuthap',-222,0,392,140],['sachbut',-250,72,386,44],['caycanh',-182,72,386,34],['caycanh',326,0,380,84],['bangtrang',-352,0,330,130],
  ['den',-110,222,240,48],['den',110,222,240,48],
  ['ghexoay',-86,0,232,58],['ghexoay',4,0,236,58],['ghexoay',94,0,232,58],['bandai',4,0,190,270,75],['laptop',-70,75,184,34],['sachbut',10,75,184,38],['laptop',88,75,184,34],['ghexoay',-176,0,190,58],['ghexoay',186,0,190,58]]}};
Object.assign(PH,{
 luatsu:{r:780,s:430,h:300,m:'luatsu',v:[['lscua',20,96,428,176],['lstranh',216,140,428,120],['lstu',-258,0,408,204],['lstu',330,0,402,150],['dongho',128,232,428,30],['lscay',-112,0,404,70],['lsban',70,0,296,230],['lsghe',-250,0,240,190],['den',-80,226,250,46],['den',110,226,250,46]]},
 xuongve:{r:820,s:440,h:300,m:'xuongve',v:[['xvbang',-150,112,438,236],['xvke',130,0,424,176],['cuaso2',310,110,438,130],['xvmay',20,0,320,176],['xvban',-268,0,280,170],['xvin',268,0,300,176],['xvden',98,76,322,46],['caycanh',-376,0,400,76],['den',-100,226,250,46],['den',120,226,250,46]]},
 cuocthi:{r:1040,s:560,h:350,m:'cuocthi',v:[['htsan',0,0,540,330],['htrem',0,0,520,372],['htden',0,276,470,380],['htbuc',-214,0,400,78],['htban',236,0,340,250],['ctcay',-400,0,470,84],['ctcay',420,0,470,84]]}});
// góc máy: dời ngang x, tiến vào z; tr: món đặt trước mặt nhân vật
const GM={
 luatsu:{p:'luatsu',x:0,z:10,tr:[['lscay',-272,0,-80,76]]},
 xuongve:{p:'xuongve',x:0,z:10,tr:[['caycanh',274,0,-80,70]]},
 cuocthi:{p:'cuocthi',x:0,z:20,tr:[['htghe',-268,0,-70,120],['htghe',272,0,-70,120]]},
 ban:{p:'quan',x:0,z:-10,tr:[['bandai',-250,0,-70,150,74],['ongdua',-222,74,-72,9],['gdo',262,0,-60,34]]},
 nhom:{p:'quan',x:150,z:30,tr:[['bandai',262,0,-74,150,74],['chai',232,74,-76,20],['gvang',-262,0,-60,34]]},
 goc:{p:'quan',x:-150,z:40,tr:[['caycanh',-262,0,-80,74]]},
 quay:{p:'quan',x:10,z:216,tr:[]},
 phong:{p:'phong',x:0,z:20,tr:[['ghexoay',-268,0,-66,58],['caycanh',270,0,-80,74]]},
 cantin:{p:'cantin',x:0,z:-10,tr:[['ctcay',-268,0,-78,70],['gdo',266,0,-60,34]]},
 cantin2:{p:'cantin',x:140,z:50,tr:[['gvang',-264,0,-60,34],['ctcay',274,0,-80,70]]},
 lop:{p:'lop',x:0,z:10,tr:[['ghexoay',-270,0,-66,58]]},
 vao:{p:'quan',x:0,z:-150,ngoai:'Cơm trưa cô Hạnh'},'vao-binh':{p:'quan',x:0,z:-150,ngoai:'Cơm trưa chú Bình'}};
const MONCHU={ctbang:'<div class="phan"><b>Cơm trưa</b><span>Thịt kho</span><span>Đậu sốt cà</span></div>',bangden:'<div class="phan"><b>Cơm hôm nay</b><span>Thịt kho</span><span>Đậu sốt cà</span><span>Rau muống xào</span></div>'};
const mon=([n,x,y,z,w,h],gx,gz)=>{const zz=z-gz;return`<i class="mon${y>0?'':' san1'}" style="--tre:${Math.round(Math.max(0,430-zz)*1.1+Math.abs(x)*.5)}ms;--x:${(x-gx).toFixed(1)};--y:${y};--z:${zz};--w:${w};--h:${h||+(w*TL[n]).toFixed(1)}"><img src="cg/${n}.webp" alt="">${MONCHU[n]||''}</i>`};
// ba bạn sinh viên nói chuyện với nhau thì ngồi quanh bàn
const NGOI=(c,A)=>A.length==3&&(c=='ban'||c=='cantin'||c=='phong')&&A.every(a=>['lan','huy','minh','ban'].includes(a));
const BANN={cantin:[['bandai',0,0,42,168,72],['ctkhay',-50,72,46,34],['ctkhay',48,72,40,34],['ctdua',2,72,50,24]],ban:[['bandai',0,0,42,168,72],['ongdua',-52,72,44,9],['bat',44,72,40,17],['chai',66,72,44,20]],phong:[['bandai',0,0,42,168,72],['sachbut',-54,72,46,32],['laptop',46,72,40,34]]};
function CANH(c,ng){if(DAIL[c])return[DAI(c),DAIG(c),''];const g=GM[c]||GM.ban,p=PH[g.p],D=p.s-g.z,V=p.v.filter(v=>v[3]-g.z>(g.ngoai?0:ng&&c=='phong'?230:24)).sort((a,b)=>b[3]-a[3]);
 const vo=`<b class="tuong" style="--w:${p.r};--h:${p.h};--x:${-g.x};--z:${D}"></b><b class="ben tr" style="--w:${D+260};--h:${p.h};--x:${-p.r/2-g.x};--z:${D}"></b><b class="ben ph" style="--w:${D+260};--h:${p.h};--x:${p.r/2-g.x};--z:${D}"></b><b class="nen2" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D}"></b><b class="tranN" style="--w:${p.r};--h:${D+260};--x:${-g.x};--z:${D};--t:${p.h}"></b>`;
 const nh=g.ngoai?`<b class="cot" style="--x:-262;--w:62;--h:330"></b><b class="cot" style="--x:262;--w:62;--h:330"></b><b class="xa" style="--w:640"></b><div class="bien">${g.ngoai}</div>${[['maibat',-113,172,-34,244],['maibat',113,172,-36,244],['caycanh',-222,0,-30,62],['xedap',206,0,-40,150],['gdo',-150,0,-20,34]].map(v=>mon(v,0,0)).join('')}`:'';
 const boc=(k,x)=>`<div class="cg ${k} m-${p.m}${ng?' gan':''}"><div class="tgi">${x}</div></div>`;
 return[boc('sau',vo+V.map(v=>mon(v,g.x,g.z)).join('')+nh)+'<div class="sang"></div>',g.tr?.length?boc('truoc',g.tr.map(v=>mon(v,0,0)).join('')):'',ng?BANN[c].map(v=>mon(v,0,0)).join(''):'']}
// cảnh dài trôi ngang khi nhân vật đi: ba lớp xa, giữa, gần chạy nhanh chậm khác nhau. Món: [ảnh, x, rộng, cao hơn sàn]
const DAIL={
 hanhlang:{w:4800,xa:[['hlday',150,1000,60],['hlday',1350,1000,60]],hong:[[1500,2300],[3900,4700]],
  giua:[['hlcua',330,330,0],['hlso',860,430,120],['hlcay',1290,120,0],['hllan',1500,800,0],['hlcot',1420,150,0],['hlcot',2240,150,0],['hltin',2460,430,150],['hltu',2960,270,0],['hlcua',3330,330,0],['hlcay',3730,120,0],['hllan',3900,800,0],['hlcot',3850,150,0],['hlcot',4640,150,0]],
  gan:[['hlcay',1500,250,-150],['hlcay',4000,270,-150]]},
 truongdh:{w:4800,xa:[['dhnha',60,620,190],['dhphuong',760,420,190],['dhnha',1300,620,190],['dhden',2080,90,200]],hong:null,
  giua:[['dhhang',0,900,0],['dhnha',160,900,0],['dhden',1130,130,0],['dhtin',1320,440,0],['dhphuong',1800,560,0],['dhxe',2380,620,-20],['dhden',3060,130,0],['dhquay',3240,440,0],['dhghe',4120,480,0],['dhhang',3680,420,0],['dhphuong',3800,560,0],['dhden',4500,130,0]],
  gan:[['dhhang',500,900,-130],['dhhang',2500,900,-120],['dhhang',4000,900,-130]]},
 langnghe:{w:4800,xa:[],hong:null,
  giua:[['lngom',120,400,0],['lnban',560,300,-30],['lncui',900,440,0],['lnnon',1420,430,0],['lntu',1920,380,0],['lngiay',2350,300,-20],['lngom',2720,400,0],['lnnon',3190,430,0],['lnban',3660,300,-30],['lncui',4000,440,0],['lntu',4470,300,0]],
  gan:[['lnco',900,330,-90],['lngio',2500,300,-90],['lnban',4050,330,-120]]}};
const DAIH={};
const TOCDO=300,DAI=(c,di)=>{const g=DAIL[c],m=([n,x,w,y],W)=>w?[0,W].map(k=>`<img src="cg/${n}.webp" alt="" style="left:${x+k}px;width:${w}px;bottom:${y}px">`).join(''):'';
 const lop=(k,W,v,x)=>`<div class="lp ${k}" style="--L:${W}px;--T:${(W/(TOCDO*v)).toFixed(1)}s">${x}</div>`;
 const tg=g.hong?(()=>{let a=0,r='';for(const[p,q]of[...g.hong,[g.w,0]]){for(const k of[0,g.w])r+=`<b style="left:${a+k}px;width:${p-a}px"></b>`;a=q}return r})():'';
 return`<div class="dl0 ${c}">${lop('xa',2400,.3,g.xa.map(v=>m(v,2400)).join(''))}${lop('giua',g.w,1,tg+'<s></s>'+g.giua.map(v=>m(v,g.w)).join(''))}</div><div class="sang"></div>`};
const DAIG=c=>{const g=DAIL[c];return`<div class="dl0 truocD"><div class="lp gan" style="--L:${g.w}px;--T:${(g.w/(TOCDO*1.35)).toFixed(1)}s">${g.gan.map(([n,x,w,y])=>[0,g.w].map(k=>`<img src="cg/${n}.webp" alt="" style="left:${x+k}px;width:${w}px;bottom:${y}px">`).join('')).join('')}</div></div>`};
// tỷ lệ một khung bước đi (rộng chia cao); người chưa có tờ bước thì nhún từng nhịp
const BUOC={lan: 0.594, huy: 0.551, minh: 0.554, thao: 0.556, khoi: 0.581, nam: 0.587, mai: 0.502};
