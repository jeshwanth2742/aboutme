const projects=[
['FailureMap','fmap',4,'failuremap','API monitoring & failure simulation','Java · Spring Boot · React Flow · AWS EC2 · RDS','An interactive graph shows which services depend on each API. Teams can simulate an outage without touching live endpoints, run bulk tests and follow health checks in real time over WebSockets.'],
['BookNest','booknest',5,'book_nest','Bookstore with explainable recommendations','React · Spring Security · JWT · MySQL · Gemini','Readers can see why each title was suggested, from shared authors to matching tags. A Gemini assistant checks the live catalog before answering. Separate customer and admin views support shopping, wishlists and order management.'],
['AI Crop Doctor','crop',4,'ai-crop-advisory','Multilingual crop disease advice','Python · MobileNetV2 · Llama · Groq · gTTS','Farmers can use voice input and hear treatment advice in their language. The app combines a photo diagnosis with local weather and soil details. A local model, cloud vision and fallback rules keep diagnosis available when a service fails.'],
['AWS Certified Cloud Practitioner','awscloud',1,'','CLF-C02'],
['AWS Certified AI Practitioner','awsai',1,'','AIF-C01']]
const $=q=>document.querySelector(q), modal=$('dialog')
const photo=(file,label)=>'<img src="assets/'+file+'.png" alt="'+label+'" onerror="this.remove()">'
const icon=name=>'<img src="icons/'+name.toLowerCase()+'.svg" alt="">'
$('#skills').innerHTML=['Java','Spring','React','Python','MySQL','AWS','Git'].map(n=>'<b>'+icon(n)+n+'</b>').join('')
$('#contact').append($('.social').cloneNode(true))
projects.forEach(([name,key,count,repo,sub,tech,desc],i)=>{
 const cert=!repo, files=Array.from({length:count},(_,j)=>key+(cert?'':j+1))
 const card=document.createElement('article')
 const link=cert?'':'<a class="repo" target="_blank" rel="noopener" href="https://github.com/jeshwanth2742/'+repo+'">'+icon('github')+' View on GitHub ↗</a>'
 card.innerHTML='<button>'+(cert?icon('aws'):'<div class="cover '+key+'">'+['⌘','B⁺','❧'][i]+photo(files[0],name)+'</div>')+'<h3>'+name+' ↗</h3>'+sub+'<p>'+(cert?'View certificate':count+' screenshots')+'</p></button>'+link
 $(cert?'#aws':'#cards').append(card)
 card.querySelector('button').onclick=()=>{
 let index=0,x
 modal.classList.toggle('cert',cert)
 $('#title').textContent=name
 $('#details').textContent=desc||sub
 $('#stack').innerHTML=(tech||'')+link
 $('#thumbs').innerHTML=files.map((f,j)=>'<button aria-label="Image '+(j+1)+'">'+(j+1)+photo(f,name)+'</button>').join('')
 const show=j=>{
 index=(j+count)%count
 $('#stage').innerHTML='<span>'+files[index]+'.png</span>'+photo(files[index],name+' '+(index+1))
 Array.from($('#thumbs').children).forEach((b,k)=>{b.classList.toggle('active',k===index);b.onclick=()=>show(k)})
 }
 $('#controls button').onclick=()=>show(index-1)
 $('#controls > button:last-child').onclick=()=>show(index+1)
 modal.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)}
 $('#stage').ontouchstart=e=>x=e.touches[0].clientX
 $('#stage').ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>45)show(index+Math.sign(d))}
 show(0);modal.showModal();modal.scrollTop=0
 }
})
$('#closeBtn').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover'))modal.close()}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
