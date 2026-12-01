// Demo public recipes (12-01 她：TOP 配方 = 推荐，不是比赛排行). Names, titles and ♥ numbers are made up.
// A recipe is a whole can: skin (plain colour + text colour, or one of our wraps) + every sticker and where it sits.
// Thumbnails in recipes/ are made by tools/make-recipe-thumbs.mjs from this list.
window.DEMO_RECIPES = [
  { id: 'lena', by: '@lena.v', title: 'Main character energy', likes: 5200, mins: 2880,
    skin: { type: 'color', body: '#a63a9e', ink: '#ffffff' },
    stickers: [
      { src: '../../assets/stk/icon.webp', key: 'ICON', u: 0.47, v: 0.24, w: 0.19, rot: -0.12 },
      { src: '../../罐子demo/stickers/S/icon-2.png', key: 'ICON', u: 0.585, v: 0.5, w: 0.07, rot: 0.2 },
      { src: '../../assets/stk/pookie.webp', key: 'POOKIE', u: 0.52, v: 0.66, w: 0.16, rot: 0.08 },
      { src: '../../罐子demo/stickers/S/pookie-1.png', key: 'POOKIE', u: 0.41, v: 0.52, w: 0.06, rot: -0.25 },
    ] },
  { id: 'mo', by: '@mo_eats', title: 'Late-night snack crew', likes: 4100, mins: 600,
    skin: { type: 'wrap', k: 'FOODIE' },
    stickers: [
      { src: '../../assets/stk/gamer.webp', key: 'GAMER', u: 0.5, v: 0.64, w: 0.17, rot: -0.06 },
      { src: '../../罐子demo/stickers/S/gamer-2.png', key: 'GAMER', u: 0.6, v: 0.45, w: 0.07, rot: 0.25 },
      { src: '../../罐子demo/stickers/S/foodie-4.png', key: 'FOODIE', u: 0.41, v: 0.5, w: 0.06, rot: -0.2 },
    ] },
  { id: 'quiet', by: '@quietq', title: 'Quiet, but deep', likes: 3300, mins: 90,
    skin: { type: 'color', body: '#3b4a6b', ink: '#ffffff' },
    stickers: [
      { src: '../../assets/stk/introvert.webp', key: 'INTROVERT', u: 0.49, v: 0.25, w: 0.18, rot: 0.05 },
      { src: '../../assets/stk/overthinker.webp', key: 'OVERTHINKER', u: 0.52, v: 0.66, w: 0.18, rot: -0.1 },
      { src: '../../罐子demo/stickers/S/nerd-1.png', key: 'NERD', u: 0.6, v: 0.47, w: 0.06, rot: 0.15 },
    ] },
  { id: 'dre', by: '@dre.24', title: 'Game day GOAT', likes: 2900, mins: 30,
    skin: { type: 'color', body: '#003DA5', ink: '#ffffff' },
    stickers: [
      { src: '../../assets/stk/goat.webp', key: 'GOAT', u: 0.48, v: 0.24, w: 0.17, rot: -0.14 },
      { src: '../../assets/stk/jokester.webp', key: 'JOKESTER', u: 0.53, v: 0.66, w: 0.17, rot: 0.1 },
      { src: '../../罐子demo/stickers/S/goat-2.png', key: 'GOAT', u: 0.6, v: 0.47, w: 0.065, rot: 0.2 },
      { src: '../../罐子demo/stickers/S/unc-1.png', key: 'UNC', u: 0.4, v: 0.5, w: 0.06, rot: -0.2 },
    ] },
  { id: 'kwav', by: '@k.wav', title: 'Unbothered', likes: 2500, mins: 1500,
    skin: { type: 'color', body: '#4a9aa6', ink: '#ffffff' },
    stickers: [
      { src: '../../assets/stk/nonchalant.webp', key: 'NONCHALANT', u: 0.49, v: 0.25, w: 0.2, rot: -0.06 },
      { src: '../../罐子demo/stickers/S/nonchalant-2.png', key: 'NONCHALANT', u: 0.59, v: 0.62, w: 0.07, rot: 0.2 },
      { src: '../../罐子demo/stickers/S/introvert-1.png', key: 'INTROVERT', u: 0.41, v: 0.6, w: 0.06, rot: -0.15 },
    ] },
  { id: 'unc', by: '@big.unc', title: 'Tailgate legend', likes: 2200, mins: 240,
    skin: { type: 'wrap', k: 'UNC' },
    stickers: [
      { src: '../../assets/stk/goat.webp', key: 'GOAT', u: 0.5, v: 0.66, w: 0.16, rot: 0.06 },
      { src: '../../罐子demo/stickers/S/unc-2.png', key: 'UNC', u: 0.6, v: 0.46, w: 0.065, rot: 0.2 },
    ] },
  { id: 'ari', by: '@ari.b', title: 'Soft launch', likes: 1800, mins: 15,
    skin: { type: 'wrap', k: 'POOKIE' },
    stickers: [
      { src: '../../assets/stk/nerd.webp', key: 'NERD', u: 0.5, v: 0.66, w: 0.16, rot: -0.08 },
      { src: '../../罐子demo/stickers/S/pookie-3.png', key: 'POOKIE', u: 0.59, v: 0.47, w: 0.07, rot: 0.15 },
    ] },
  { id: 'theo', by: '@theo.r', title: 'Study break', likes: 1400, mins: 400,
    skin: { type: 'color', body: '#f2c94c', ink: '#003DA5' },
    stickers: [
      { src: '../../assets/stk/nerd.webp', key: 'NERD', u: 0.49, v: 0.25, w: 0.18, rot: 0.08 },
      { src: '../../assets/stk/foodie.webp', key: 'FOODIE', u: 0.52, v: 0.66, w: 0.17, rot: -0.1 },
      { src: '../../罐子demo/stickers/S/nerd-3.png', key: 'NERD', u: 0.6, v: 0.46, w: 0.06, rot: 0.2 },
    ] },
];
