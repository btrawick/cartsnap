// Shelf tags can contain unit prices, loyalty pricing and several numbers.
// Prioritize dollar amounts on lines with sale/price indicators, and always allow edits.
export function parseTag(text){
 const lines=(text||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
 const candidates=[];
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  const matches=[...line.matchAll(/(?:\$\s*)?(\d{1,4})[.,](\d{2})\b/g)];
  for(const m of matches){const value=Number(m[1]+'.'+m[2]);if(value<=0||value>9999)continue;
   const unit=/\b(\/\s*(?:100\s*)?(?:g|kg|lb|oz|ml|l|each)|per\s+(?:100g|kg|lb|l))\b/i.test(line);
   const score=(line.includes('$')?5:0)+(/\b(sale|special|our price|now|price)\b/i.test(line)?3:0)-(unit?7:0)-(/\b(reg|regular|was|save|off)\b/i.test(line)?5:0)+Math.min(3,value<100?1:0);
   candidates.push({value,score,line:i});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||b.line-a.line);
 const choice=candidates[0];
 const words=lines.filter(l=>/[a-zA-Z]{3}/.test(l)&&!/\b(price|sale|save|member|loyalty|regular|per|each|limit|off|tax)\b/i.test(l)&&!/^\d/.test(l));
 return {price:choice?choice.value.toFixed(2):'',name:(words[0]||'').slice(0,65),raw:text||''};
}
export const cents=n=>Math.round(Number(n)*100);
export const money=c=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD'}).format(c/100);
export function totals(items){let sub=0,tax=0;for(const i of items){const line=i.priceCents*i.quantity;sub+=line;tax+=i.taxable?Math.round(line*.05):0}return {sub,tax,total:sub+tax}}
