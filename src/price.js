// Recognize whole-dollar electronic tags as well as decimal prices.
export function parseTag(text){
 const lines=(text||'').split(/\n/).map(x=>x.trim()).filter(Boolean);
 const candidates=[];
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  const unit=/\bper\b|\/\s*(?:100\s*)?(?:g|kg|lb|oz|ml|l|ea|each)\b/i.test(line);
  const old=/\b(reg|regular|was|save|off)\b/i.test(line);
  const normalized=line.replace(/^[$＄]\s*$/,'$');
  const joined=normalized==='$'&&/^\d{1,4}(?:[.,]\d{2})?$/.test(lines[i+1]||'')?'$'+lines[i+1]:normalized;
  const matches=[...joined.matchAll(/(?<![\d.,])(?:([$＄])\s*(\d{1,4})(?:[.,](\d{2}))?(?![\d.,])|(\d{1,4})[.,](\d{2})(?![\d.,]))/g)];
  for(const m of matches){
   const value=Number((m[2]||m[4])+'.'+(m[3]||m[5]||'00'));
   if(value<=0||value>9999)continue;
   const score=(m[1]?12:4)+(/\b(sale|special|our price|now|price)\b/i.test(line)?3:0)-(unit?10:0)-(old?8:0);
   candidates.push({value,score,line:i});
  }
  if(/^\d{1,3}$/.test(line)&&Number(line)>0)candidates.push({value:Number(line),score:2,line:i});
 }
 candidates.sort((a,b)=>b.score-a.score||a.line-b.line);
 const choice=candidates[0];
 const words=lines.filter(l=>/[a-zA-Z]{3}/.test(l)&&!/\b(price|sale|save|member|loyalty|regular|per|each|limit|off|tax|gst)\b/i.test(l)&&!/^\d/.test(l));
 return {price:choice?choice.value.toFixed(2):'',name:(words[0]||'').slice(0,65),raw:text||''};
}
export const cents=n=>Math.round(Number(n)*100);
export const money=c=>new Intl.NumberFormat('en-CA',{style:'currency',currency:'CAD'}).format(c/100);
export function totals(items){let sub=0,tax=0;for(const i of items){const line=i.priceCents*i.quantity;sub+=line;tax+=i.taxable?Math.round(line*.05):0}return {sub,tax,total:sub+tax}}
