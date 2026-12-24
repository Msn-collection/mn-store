// Which model belongs to which product and colour (same order as products.js)
import { watch, duo } from './watch.js';
import * as J from './jewel.js';

const paz = (c, dial, logo) => ({ shape: 'oct', screws: true, ap: true, pattern: 'tap', logo: 'l_paz', logoW: .42, date: true, case: c, dial, ink: logo || '#f2f2f2', hand: c === 'rose' ? 'rose' : 'silver', logoColor: c === 'rose' ? 0xe9b09a : logo ? 0x333336 : 0xffffff });
const poe = (c, dial, x = {}) => ({ shape: 'cush', ears: true, dialShape: 'cush', pattern: 'lines', logo: 'l_poe', logoW: .46, date: true, dots: true, spade: true, case: c, dial, ink: '#f4f4f4', hand: c, ...x });
const lite = { ink: '#2a2b2e', logoColor: 0x3a3b3e };
const D = { black: ['#26272a', '#0e0f11'], white: ['#f6f6f4', '#dcdedf'], blue: ['#2c4f86', '#0e2145'], green: ['#1f7a55', '#062c1d'], teal: ['#23a7a5', '#07484f'] };
const skel = (p, c, x) => ({ shape: 'oct', photo: p, case: c, ...x });
const tomi = (c, dial, x) => ({ shape: 'round', fine: true, pattern: 'sun', word: 'TOMI', date: true, case: c, dial, ink: '#f0f0f0', ...x });
const chr = (c, bz, dial, x) => ({ shape: 'octSharp', dialShape: 'oct', chrono: true, pattern: 'tap', logo: 'l_poe', logoW: .4, date: true, strap: 'rubber', case: c, bezel: bz, crown: bz, dial, ink: '#f4f4f4', sub: ['#f0f1f3', '#b9bdc4'], subInk: '#1c1d20', ...x });

const C = {
  'wt-paazomu-main': [paz('gunmetal', D.black), paz('rose', D.black), paz('rose', D.white, '#6b5a54'), paz('rose', D.blue), paz('silver', D.black), paz('silver', D.white, '#3a3b3e')].map(o => () => watch(o)),
  'wt-poedagar-square': [poe('silver', D.white, lite), poe('silver', D.green), poe('silver', D.blue), poe('silver', D.teal), poe('silver', D.black), poe('rose', D.white, { ...lite, ink: '#6b5a54' }), poe('rose', D.black)].map(o => () => watch(o)),
  'wt-longlux-skeleton': [skel('s0', 'silver', { screws: true }), skel('s1', 'gold'), skel('s2', 'gold', { shape: 'cush', ears: true, dialShape: 'cush' }), skel('s3', 'gold'), skel('s4', 'black', { shape: 'cush', ears: true, dialShape: 'cush' })].map(o => () => watch(o)),
  'wt-longlux-iced': [skel('i0', 'gold', { iced: 2 }), skel('i1', 'silver', { bezel: 'gold', crown: 'gold', center: 'gold', iced: 1 }), skel('i2', 'silver', { bezel: 'gold', crown: 'gold', center: 'gold', iced: 2 })].map(o => () => watch({ ...o, shape: 'cush', ears: true, dialShape: 'cush' })),
  'wt-matte-duo': [duo],
  'wt-tomi-giftbox': [tomi('black', D.black, { fluted: true }), tomi('silver', ['#fbfbfa', '#c9ccd1'], { bezel: 'gold', center: 'gold', crown: 'gold', hand: 'gold', ink: '#2a2b2e' }), tomi('silver', D.blue), tomi('black', D.black, { bezel: 'rose', center: 'rose', crown: 'rose', hand: 'rose', ink: '#e3a088' }), tomi('gold', ['#f3cf7c', '#a87a26'], { hand: 'gold', ink: '#4b3510' })].map(o => () => watch(o)),
  'wt-sport-skeleton': [['r0', 'black'], ['r1', 'rose']].map(([p, c]) => () => watch({ shape: 'tonneau', photo: p, case: c, strap: 'rubber', ribbed: true, strapColor: 0x17181a, lug: .66, crown: 'black' })),
  'wt-poedagar-893-chrono': [chr('silver', 'blue', D.blue, { strapColor: 0x1f3f78 }), chr('black', 'gold', D.black, { strapColor: 0x18191b, hand: 'gold', ink: '#f0bf5c', logoColor: 0xf0bf5c, sub: ['#3a3b3f', '#1d1e21'], subInk: '#f0bf5c' }), chr('gold', 'gold', D.green, { strapColor: 0x1c4a34, hand: 'gold', sub: ['#f5d58c', '#b98a35'] }), chr('silver', 'silver', D.white, { strapColor: 0xe6e6e3, ...lite, sub: ['#e7e8ea', '#b3b7be'] })].map(o => () => watch(o)),
  'wt-poedagar-leather': [poe('silver', D.blue, { strap: 'leather', strapColor: 0x1d3a6e }), poe('silver', D.green, { strap: 'leather', strapColor: 0x17452f }), poe('rose', D.black, { strap: 'leather', strapColor: 0x1b1b1d })].map(o => () => watch(o)),
};
const jm = (id, f, L) => { C[id] = L.map(o => () => f(typeof o === 'string' ? { metal: o } : o)); };
jm('jw-flame-necklace', J.flame, ['rose', 'gold', 'silver']); jm('jw-hamsa-necklace', J.hamsa, ['silver', 'gold', 'rose']); jm('jw-chai-necklace', J.chai, ['gold', 'silver', 'rose']);
jm('jw-cuban-chain', J.cubanChain, ['gold', 'silver', 'silver']); jm('jw-cuban-bracelet', J.cubanBracelet, ['silver', 'gold']); jm('jw-cuban-set', J.cubanSet, ['gold', 'silver']);
jm('jw-tennis-necklace', J.tennisNecklace, ['gold', 'silver']); jm('jw-tennis-set', J.tennisSet, ['gold', 'silver']);
jm('jw-tennis-bracelet', J.tennisBracelet, [{ metal: 'silver' }, { metal: 'gold' }, { metal: 'silver', stone: 0x2a2b30 }, { metal: 'silver', stone: 0xd0152c }, { metal: 'silver', stone: 0x35c4e8 }, { metal: 'silver', stone: 0x0d9a58 }, { metal: 'silver', stone: 0x1f45b5 }, { metal: 'silver', stone: 0xf09cc4 }]);
jm('jw-round-chain', J.boxChain, ['silver', 'gold']); jm('jw-snake-bracelet', J.snake, ['silver']); jm('jw-clover-tennis-bracelet', J.clover, ['silver']);
export default C;
