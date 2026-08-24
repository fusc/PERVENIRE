  const AREAS = [
    {
      name: "Administração",
      keywords: ["administra", "gestão", "processos", "planejamento", "organiza", "excel", "rotina administrativa", "backoffice"]
    },
    {
      name: "Gerência",
      keywords: ["gerente", "gerência", "liderança", "lidera", "equipe", "supervis", "resultados", "metas", "kpi", "gestão de pessoas"]
    },
    {
      name: "Marketing e Propaganda",
      keywords: ["marketing", "propaganda", "publicidade", "redes sociais", "campanha", "branding", "mídia", "social media", "conteúdo", "criativ"]
    },
    {
      name: "Assistente Administrativo",
      keywords: ["assistente", "auxiliar administrativo", "atendimento", "agenda", "arquivo", "documentos", "recepção", "rotinas de escritório"]
    },
    {
      name: "Contador",
      keywords: ["contador", "contabilidade", "contábil", "fiscal", "balanço", "impostos", "crc", "conciliação", "tributár"]
    },
    {
      name: "Logística",
      keywords: ["logística", "estoque", "transporte", "supply chain", "armazém", "expedição", "frota", "distribuição", "almoxarifado"]
    }
  ];

  function analyzeResume(){
    const text = document.getElementById('resumeInput').value.toLowerCase().trim();
    const resultsEl = document.getElementById('results');
    document.getElementById('applyForm').classList.remove('show');
    document.getElementById('successMsg').classList.remove('show');

    if(!text){
      resultsEl.innerHTML = '<p class="empty-state">Cole o texto do seu currículo para começar a análise.</p>';
      return;
    }

    const scored = AREAS.map(area => {
      let score = 0;
      area.keywords.forEach(k => { if(text.includes(k)) score++; });
      return {...area, score};
    }).filter(a => a.score > 0).sort((a,b) => b.score - a.score);

    if(scored.length === 0){
      resultsEl.innerHTML = '<p class="empty-state">Não encontramos correspondência direta ainda. Tente descrever suas experiências e habilidades com mais detalhes.</p>';
      return;
    }

    resultsEl.innerHTML = scored.map(a => `
      <div class="result-item">
        <div>
          <div class="r-title">${a.name}</div>
          <div class="r-match">${a.score} ponto(s) de compatibilidade</div>
        </div>
        <button onclick="selectVaga('${a.name.replace(/'/g,"\\'")}')">Candidatar-se</button>
      </div>
    `).join('');
  }

  function selectVaga(name){
    const form = document.getElementById('applyForm');
    document.getElementById('applyLabel').textContent = `Candidatar-se para: ${name}`;
    form.classList.add('show');
    document.getElementById('successMsg').classList.remove('show');
    form.scrollIntoView({behavior:'smooth', block:'center'});
  }

  function submitApplication(){
    const name = document.getElementById('candName').value.trim();
    const email = document.getElementById('candEmail').value.trim();
    if(!name || !email){
      alert('Preencha ao menos nome e e-mail para continuar.');
      return;
    }
    document.getElementById('applyForm').classList.remove('show');
    document.getElementById('successMsg').classList.add('show');
  }
