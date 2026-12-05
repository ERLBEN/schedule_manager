async function loadDashboard(){
  const status=document.getElementById('api-status');
  const list=document.getElementById('schedule-list');
  try{
    const health=await fetch('/api/health');
    const data=await health.json();
    status.textContent=data.ok?'API connected successfully.':'API response received.';
    const response=await fetch('/api/schedules');
    const result=await response.json();
    list.textContent=result.schedules?.length?JSON.stringify(result.schedules):'No saved schedules yet. '+(result.message||'');
  }catch(error){status.textContent='Could not connect to the API. Start the app with vercel dev.';list.textContent='';}
}
loadDashboard();
