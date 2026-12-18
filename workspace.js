function update(){
const count=current.fields.map((f,i)=>raw(i)!==''&&$('v'+i)?.getAttribute('aria-invalid')!=='true')
$('phase').textContent=['PONV','MAP','ΔP','P/F'][active]
$('track').innerHTML=count.map(ok=>'<i class="'+(ok?'ok':'')+'"></i>').join('')
$('complete').textContent=count.filter(Boolean).length+' / '+count.length+' entered'
$('next').textContent='Next · '+models[(active+1)%4].name+' →'
$('next').onclick=()=>{location.hash=models[(active+1)%4].slug}
}
function refresh(){ $('fields').inert=demo;document.body.dataset.tool=active;update() }
new MutationObserver(refresh).observe($('fields'),{childList:true})
new MutationObserver(refresh).observe($('status'),{childList:true})
refresh()
