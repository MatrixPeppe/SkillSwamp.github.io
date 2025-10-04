const sample = [
  {name:'Marco',skill:['Python','Excel'],dist:'400m',bio:'Ingegnere che ama insegnare',hours:3},
  {name:'Lucia',skill:['Chitarra','Figma'],dist:'1.2 km',bio:'Designer e musicista',hours:5},
  {name:'Omar',skill:['Falegnameria','Restauro'],dist:'2 km',bio:'Hobbista esperto',hours:2}
];

const findBtn = document.getElementById('findBtn');
const matches = document.getElementById('matches');
const meterBar = document.getElementById('meterBar');

function showMatches(skill){
  matches.innerHTML='';
  const lower = skill.toLowerCase();
  const found = sample.filter(s=> s.skill.join(' ').toLowerCase().includes(lower));
  const list = found.length ? found : sample;

  list.forEach(p=>{
    const el = document.createElement('div');
    el.className='match';
    el.innerHTML = `
      <div style="flex:1">
        <div style="font-weight:700">${p.name} 
          <span style="font-size:12px;color:var(--muted)">· ${p.dist}</span>
        </div>
        <div class="note">${p.bio}</div>
      </div>
      <div style="text-align:right;min-width:90px">
        <div style="font-weight:700">${p.hours}h</div>
        <div class="note">crediti</div>
      </div>`;
    matches.appendChild(el);
  });

  matches.classList.add('pulse');
  setTimeout(()=>matches.classList.remove('pulse'),900);
}

findBtn.addEventListener('click',()=>{
  const s = document.getElementById('skillInput').value || '';
  findBtn.disabled=true;
  findBtn.textContent='Cercando...';
  setTimeout(()=>{
    findBtn.disabled=false;
    findBtn.textContent='Trova match';
    showMatches(s);
  },900);
});

function simulateCredit(){
  meterBar.style.width = '70%';
  setTimeout(()=>meterBar.style.width='88%',200);
}

function openModal(){
  document.getElementById('modal').style.display='flex';
}

function closeModal(){
  document.getElementById('modal').style.display='none';
}

document.addEventListener('DOMContentLoaded',()=>{
  simulateCredit();
  showMatches('Python');
});
