const KEY='starlight-academy-save-v1';
const initial={step:0,gems:128,level:1,xp:34,unlocked:['prism'],collections:{books:0,stars:0,gems:1,flowers:0},outfit:'Rose academy',wings:'Starlight',companion:'Pip',transformed:false};
export class SaveSystem{
 static load(){try{return{...initial,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch{return{...initial};}}
 static save(data){try{localStorage.setItem(KEY,JSON.stringify(data));return true;}catch{return false;}}
 static reset(){localStorage.removeItem(KEY);return{...initial};}
}
