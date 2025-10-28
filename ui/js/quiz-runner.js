
/* Simple Quiz Runner (non-React) */
(function(){
  const quizRoot = document.getElementById('quiz-root');
  if(!quizRoot) return;
  const parts = Object.keys(window.quizData || {});
  if(parts.length === 0) {
    quizRoot.innerHTML = "<p>Không có dữ liệu bài tập.</p>";
    return;
  }
  let currentPart = parts[0];
  let qIndex = 0;
  let answers = {};

  function renderNav(){
    const nav = document.createElement('div');
    nav.className = "quiz-nav";
    parts.forEach(p =>{
      const btn = document.createElement('button');
      btn.type = "button";
      btn.textContent = p;
      if(p === currentPart) btn.disabled = true;
      btn.addEventListener('click', ()=>{
        currentPart = p; qIndex = 0; render();
      });
      nav.appendChild(btn);
    });
    return nav;
  }

  function renderQuestion(){
    const qlist = window.quizData[currentPart];
    if(!qlist || qlist.length === 0) return document.createElement('div');
    const q = qlist[qIndex];
    const wrap = document.createElement('div');
    wrap.className = "quiz-question";
    const h = document.createElement('h3');
    h.textContent = `${currentPart} - Câu ${qIndex+1}/${qlist.length}`;
    wrap.appendChild(h);
    const p = document.createElement('p');
    p.innerHTML = q.q || q.question || ("Question "+(qIndex+1));
    wrap.appendChild(p);
    const opts = document.createElement('div');
    opts.className = "quiz-options";
    (q.options || []).forEach(opt => {
      const b = document.createElement('button');
      b.type = "button";
      b.innerHTML = opt;
      b.addEventListener('click', ()=>{
        answers[`${currentPart}_${qIndex}`] = opt;
        render();
      });
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
    return wrap;
  }

  function renderControls(){
    const ctrl = document.createElement('div');
    ctrl.className = "quiz-controls";
    const prev = document.createElement('button');
    prev.type="button"; prev.textContent="‹ Prev";
    prev.disabled = qIndex===0;
    prev.addEventListener('click', ()=>{ qIndex--; render();});
    const next = document.createElement('button');
    next.type="button"; next.textContent="Next ›";
    next.disabled = qIndex >= (window.quizData[currentPart].length-1);
    next.addEventListener('click', ()=>{ qIndex++; render();});
    const submit = document.createElement('button');
    submit.type="button"; submit.textContent="Nộp bài";
    submit.addEventListener('click', ()=>{ showResults(); });
    ctrl.appendChild(prev); ctrl.appendChild(next); ctrl.appendChild(submit);
    return ctrl;
  }

  function showResults(){
    const container = document.createElement('div');
    container.className = "quiz-results";
    let total=0, correct=0;
    parts.forEach(p=>{
      (window.quizData[p]||[]).forEach((q, i)=>{
        total++;
        const key = `${p}_${i}`;
        const user = answers[key];
        const ok = (user && (user === (q.correct || q.answer || q.answers))) ? 1:0;
        if(ok) correct++;
      });
    });
    container.innerHTML = `<h3>Kết quả: ${correct}/${total} đúng</h3>`;
    quizRoot.innerHTML = '';
    quizRoot.appendChild(container);
  }

  function render(){
    quizRoot.innerHTML = '';
    quizRoot.appendChild(renderNav());
    quizRoot.appendChild(renderQuestion());
    quizRoot.appendChild(renderControls());
  }

  render();
})();
