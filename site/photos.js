// Photos of Egypt from Unsplash (free to use under the Unsplash licence, no payment or credit required).
// Served from images.unsplash.com in the size each place needs. Replace with the company's own photos when they are ready.
const U = id => (w = 1200, h = 0) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? '&h=' + h : ''}&q=70`;
const P = {
  pyramids: U('1568322445389-f64ac2515020'), pyramids2: U('1503177119275-0aa32b3a9368'), pyramids3: U('1541769740-098e80269166'),
  camels: U('1705628080778-f86b2f90a114'), giza: U('1600520611035-84157ad4084d'),
  luxor: U('1710886324980-997f7742f16c'), luxor2: U('1629468855534-450d7c4c5f72'), karnak: U('1584719763904-2799b453ba8d'), karnak2: U('1678640982613-70150a406d0a'),
  aswan: U('1633033254409-bd538e785f51'), aswan2: U('1644517270263-4112379d97ca'), felucca: U('1684100096410-fd39cdff91a3'), felucca2: U('1648139210634-850da9f936fa'),
  abusimbel: U('1633163893862-4cdc62de7d82'), abusimbel2: U('1633163940265-e0e82292e290'),
  alexandria: U('1697546889969-27f7b5be8664'), alexandria2: U('1594808815295-52034d585f56'),
  redsea: U('1665643956022-ee053e925743'), redsea2: U('1566288623377-bbd84ce50eb1'),
  mosque: U('1572252009286-268acec5ca0a'), mosque2: U('1595979904086-471704dc0e81'), cairo: U('1640956641338-5a07e5811ca6'),
  // home page slider and service pages
  camelPyramid: U('1559738933-d69ac3ff674b'), cairoDomes: U('1653185105481-c5b316c358f6'), balloon: U('1589697376437-976c49dadc18'), balloons: U('1738167370816-917e8a216168'),
  felucca3: U('1668647054289-c144505e71de'), street: U('1670001779699-29a6b09835be'), camels2: U('1542916514-3e2119eefeb7')
};
// one main photo and a few more for each destination
const DEST = { cairo: ['pyramids', 'mosque', 'pyramids3', 'cairo'], alexandria: ['alexandria', 'alexandria2'], luxor: ['luxor', 'karnak', 'luxor2', 'karnak2'],
  aswan: ['aswan', 'felucca', 'aswan2', 'felucca2'], abusimbel: ['abusimbel', 'abusimbel2'], redsea: ['redsea', 'redsea2'] };
// the photo that stands for each tour picture
const SCENE = { pyramids: 'pyramids2', museum: 'giza', step: 'pyramids3', bent: 'camels', bazaar: 'cairo', minaret: 'mosque2', sea: 'alexandria', columns: 'karnak', felucca: 'felucca', colossi: 'luxor2' };
const photo = (k, w, h) => (P[k] || P.pyramids)(w, h);
const destPhotos = d => (DEST[d] || ['pyramids']).map(k => P[k]);
const scenePhoto = (s, w, h) => photo(SCENE[s] || 'pyramids', w, h);
module.exports = { photo, destPhotos, scenePhoto, P };
