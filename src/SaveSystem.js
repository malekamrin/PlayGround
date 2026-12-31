const KEY='starlight-fairy-academy-v1';
const defaults={location:'prism',gems:24,hp:100,mp:80,exp:340,level:1,step:0,unlocked:['prism'],inventory:['Moon Library Book','Fairy Crystal Gem'],collectibles:{books:1,stars:0,gems:1,flowers:0},companion:'Fox',wardrobe:{hair:'Rose',wings:'Starry',weapon:'Starlight Wand',boots:'Petal Boots',outfit:'Petal Bloom'},transformed:false};
export class SaveSystem{
 constructor(){try{this.data={...defaults,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{this.data={...defaults}}}
 save(){localStorage.setItem(KEY,JSON.stringify(this.data))}
 reset(){this.data=structuredClone(defaults);this.save()}
 addGems(n){this.data.gems+=n;this.save()}
 unlock(id){if(!this.data.unlocked.includes(id))this.data.unlocked.push(id);this.save()}
 setLocation(id){this.data.location=id;this.unlock(id);this.save()}
 setStep(step){this.data.step=Math.min(step,12);this.save()}
}
