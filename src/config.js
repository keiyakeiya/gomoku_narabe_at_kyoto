export const V_STREETS = [
  { id: 'horikawa',      name: '堀川通',   major: true,  rStart: 0, rEnd: 16 },
  { id: 'samegai',       name: '醒ヶ井通', major: false, rStart: 0, rEnd: 16 },
  { id: 'aburanokoji',   name: '油小路通', major: false, rStart: 0, rEnd: 16 },
  { id: 'ogawa',         name: '小川通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'nishinotoin',   name: '西洞院通', major: false, rStart: 0, rEnd: 16 },
  { id: 'kamaza',        name: '釜座通',   major: false, rStart: 0, rEnd: 12 },
  { id: 'shinmachi',     name: '新町通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'koromonotana',  name: '衣棚通',   major: false, rStart: 0, rEnd:  6 },
  { id: 'muromachi',     name: '室町通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'ryogaemachi',   name: '両替町通', major: false, rStart: 0, rEnd:  4 },
  { id: 'karasuma',      name: '烏丸通',   major: true,  rStart: 0, rEnd: 16 },
  { id: 'kurumayacho',   name: '車屋町通', major: false, rStart: 0, rEnd:  2 },
  { id: 'higashinotoin', name: '東洞院通', major: false, rStart: 0, rEnd: 16 },
  { id: 'ainomachi',     name: '間之町通', major: false, rStart: 0, rEnd:  2 },
  { id: 'takakura',      name: '高倉通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'sakaimachi',    name: '堺町通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'yanaginobamba',    name: '柳馬場通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'tominokoji',    name: '富小路通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'fuyacho',    name: '麩屋町通',   major: false, rStart: 0, rEnd: 16 },
  { id: 'gokomachi',    name: '御幸町通',   major: false, rStart: 0, rEnd: 16 }
];

export const H_STREETS = [
  // { id: 'marutamachi', name: '丸太町通', major: true,  cStart: 0,  cEnd: 19 },
  // { id: 'gap-0',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  // { id: 'takeyamachi', name: '竹屋町通', major: false, cStart: 0,  cEnd: 19 },
  // { id: 'gap-1',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  // { id: 'ebisugawa',   name: '夷川通',   major: false, cStart: 0,  cEnd: 19 },
  // { id: 'gap-2',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  // { id: 'nijo',        name: '二条通',   major: false, cStart: 0,  cEnd: 19 },
  // { id: 'gap-3',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  // { id: 'oshikoji',    name: '押小路通', major: false, cStart: 0,  cEnd: 19 },
  // { id: 'gap-4',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'oike',        name: '御池通',   major: true,  cStart: 0,  cEnd: 19 },
  { id: 'gap-5',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'aneyakoji',   name: '姉小路通', major: false, cStart: 0,  cEnd: 19 },
  { id: 'gap-6',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'sanjo',       name: '三条通',   major: true,  cStart: 0,  cEnd: 19 },
  { id: 'gap-7',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'rokkaku',     name: '六角通',   major: false, cStart: 0,  cEnd: 19 },
  { id: 'gap-8',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'takoyakushi', name: '蛸薬師通', major: false, cStart: 0,  cEnd: 19 },
  { id: 'gap-9',       name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'nishikikoji', name: '錦小路通', major: false, cStart: 0,  cEnd: 19 },
  { id: 'gap-10',      name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'shijo',       name: '四条通',   major: true,  cStart: 0,  cEnd: 19 },
  { id: 'gap-11',      name: '',         dummy: true,  cStart: -1, cEnd: -1 },
  { id: 'ayanokoji',   name: '綾小路通', major: false, cStart: 0,  cEnd: 19 },
  { id: 'nagaharacho',      name: '',         major: false,  cStart: 15, cEnd: 16 },
  { id: 'bukkoji',     name: '仏光寺通', major: false, cStart: 0,  cEnd: 19 }
];

export const ACTIVE_ROWS = H_STREETS
  .map((h, r) => (!h.dummy ? r : null))
  .filter(r => r !== null);

export const DISABLED_POINTS = new Set([
  '4,1',
  '12,3',
  '14,3',
  '6,5',
  '8,5',
  '8,7',
  // '20,0', '20,1', '12,5', '14,7', '14,9'
]);

export const ROWS = H_STREETS.length;
export const COLS = V_STREETS.length;
export const CELL_SIZE = 25;
export const ORIGIN_X = 100;
export const ORIGIN_Y = 55;
export const WIN_LENGTH = 5;
export const MODES = ['h', 'v', 'd1', 'd2'];

export const EMPTY = 0;
export const BLACK = 1;
export const WHITE = 2;
export const DIFF_LABELS = { easy: '弱い', normal: '普通', hard: '強い' };
