import sharp from 'sharp';
import {mkdir,stat} from 'node:fs/promises';
const source=process.argv[2];
if(!source)throw new Error('Pass the directory containing the approved live-site captures.');
const out='public/images';
await mkdir(out,{recursive:true});
for(const [input,name,width] of [['home-desktop.jpg','keyin-home',1440],['home-mobile.jpg','keyin-mobile',390],['home-hero.jpg','keyin-hero',1440],['logo.png','keyin-logo',900],['illustration.png','keyin-illustration',1000]]){
 await sharp(`${source}/${input}`).resize({width,withoutEnlargement:true}).webp({quality:84}).toFile(`${out}/${name}.webp`);
}
// Generate the shared phone thumbnail from the captured mobile homepage.
await import('./generate-keyin-thumbnail.mjs');
// Two full-width details show the brand system without inventing extra website pages.
for(const [name,top,height] of [['channels',2310,620],['merch',930,620]]){
 await sharp(`${source}/home-desktop.jpg`).extract({left:0,top,width:1440,height}).resize(1440).webp({quality:85}).toFile(`${out}/keyin-${name}.webp`);
}
for(const name of ['keyin-home','keyin-mobile','keyin-hero','keyin-logo','keyin-illustration','work-kindly-keyin-1280'])console.log(name,Math.round((await stat(`${out}/${name}.webp`)).size/1024)+' KB');
