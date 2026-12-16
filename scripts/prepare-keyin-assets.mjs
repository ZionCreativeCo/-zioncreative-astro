import sharp from 'sharp';
import {mkdir,stat} from 'node:fs/promises';
const source=process.argv[2];
if(!source)throw new Error('Pass the directory containing the approved live-site captures.');
const out='public/images';
await mkdir(out,{recursive:true});
for(const [input,name,width] of [['home-desktop.jpg','keyin-home',1440],['home-mobile.jpg','keyin-mobile',390],['home-hero.jpg','keyin-hero',1440],['logo.png','keyin-logo',900],['illustration.png','keyin-illustration',1000]]){
 await sharp(`${source}/${input}`).resize({width,withoutEnlargement:true}).webp({quality:84}).toFile(`${out}/${name}.webp`);
}
// A reusable device illustration keeps the real screenshot intact inside the screen.
const screen=await sharp(`${source}/home-desktop.jpg`).extract({left:0,top:0,width:1440,height:900}).resize(1080,675).png().toBuffer();
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="960" viewBox="0 0 1280 960"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#e7edf7"/><stop offset="1" stop-color="#bbcbe7"/></linearGradient><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#8b8d91"/><stop offset=".5" stop-color="#353638"/><stop offset="1" stop-color="#737579"/></linearGradient><filter id="shadow"><feGaussianBlur stdDeviation="17"/></filter><clipPath id="screen"><rect x="100" y="93" width="1080" height="675" rx="3"/></clipPath></defs><rect width="1280" height="960" fill="url(#bg)"/><ellipse cx="640" cy="887" rx="390" ry="24" fill="#1d2f50" opacity=".22" filter="url(#shadow)"/><path d="M568 765H712L730 861H550Z" fill="url(#metal)"/><path d="M492 856H788L833 879Q640 895 447 879Z" fill="#727579"/><rect x="81" y="74" width="1118" height="716" rx="22" fill="#17191c" stroke="#767b83" stroke-width="2"/><image href="data:image/png;base64,${screen.toString('base64')}" x="100" y="93" width="1080" height="675" clip-path="url(#screen)"/><circle cx="640" cy="83" r="2.5" fill="#394351"/></svg>`;
for(const width of [640,1280])await sharp(Buffer.from(svg)).resize(width).webp({quality:87}).toFile(`${out}/work-kindly-keyin-${width}.webp`);
// Two full-width details show the brand system without inventing extra website pages.
for(const [name,top,height] of [['channels',2310,620],['merch',930,620]]){
 await sharp(`${source}/home-desktop.jpg`).extract({left:0,top,width:1440,height}).resize(1440).webp({quality:85}).toFile(`${out}/keyin-${name}.webp`);
}
for(const name of ['keyin-home','keyin-mobile','keyin-hero','keyin-logo','keyin-illustration','work-kindly-keyin-1280'])console.log(name,Math.round((await stat(`${out}/${name}.webp`)).size/1024)+' KB');
