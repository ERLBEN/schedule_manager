const form=document.getElementById('request-form');
form.addEventListener('submit',async(event)=>{
  event.preventDefault();
  const message=document.getElementById('form-message');
  const payload={title:form.title.value.trim(),date:form.date.value};
  try{
    const response=await fetch('/api/schedules',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const result=await response.json();
    message.textContent=response.ok?result.message:result.error||'Request failed.';
    if(response.ok) form.reset();
  }catch(error){message.textContent='Unable to submit. Please try again.';}
});
