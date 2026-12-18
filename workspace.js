function update(){
const count=current.fields.map((f,i)=>raw(i)!==''&&$('v'+i)?.getAttribute('aria-invalid')!=='true')
$('phase').textContent=['PONV','MAP','ΔP','P/F','V̇E','Cdyn','Cstat','Raw','PBW','A–a','CaO₂','DO₂','PPV','BSA','EBV','TOF'][active]
$('track').innerHTML=count.map(ok=>'<i class="'+(ok?'ok':'')+'"></i>').join('')
$('complete').textContent=count.filter(Boolean).length+' / '+count.length+' entered'
$('next').textContent='Next · '+models[(active+1)%models.length].name+' →'
$('next').onclick=()=>{picker[(active+1)%models.length].click()}
}
function refresh(){ $('fields').inert=demo;document.body.dataset.tool=active;update() }
new MutationObserver(refresh).observe($('fields'),{childList:true})
new MutationObserver(refresh).observe($('status'),{childList:true})
refresh()
