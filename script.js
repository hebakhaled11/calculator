    let display = document.getElementById('display');
    let historyEntries = document.getElementById('history-entries');
    let current = '';

    function insert(val) {
      if (display.innerText === "0") display.innerText = "";
      display.innerText += val;
      current = display.innerText;
    }

    function clearAll() {
      display.innerText = "0";
      current = "";
    }

    function clearEntry() {
      display.innerText = display.innerText.slice(0, -1) || "0";
      current = display.innerText;
    }

    function calculate() {
      try {
        let expr = display.innerText
          .replace(/π/g, "Math.PI")
          .replace(/e/g, "Math.E")
          .replace(/√/g, "Math.sqrt")
          .replace(/\^/g, "**")
          .replace(/sin\(/g, "Math.sin(")
          .replace(/cos\(/g, "Math.cos(")
          .replace(/tan\(/g, "Math.tan(")
          .replace(/log\(/g, "Math.log10(")
          .replace(/ln\(/g, "Math.log(");

        let result = eval(expr);
        addHistory(display.innerText + " = " + result);
        display.innerText = result;
        current = result;
      } catch (e) {
        display.innerText = "Error";
      }
    }

    function addHistory(entry) {
      let div = document.createElement('div');
      div.className = 'history-entry';
      div.innerText = entry;
      historyEntries.prepend(div);
    }

    function clearHistory() {
      historyEntries.innerHTML = '';
    }

    /* Particles Background */
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particlesArray = [];
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }
      draw() {
        ctx.fillStyle = 'rgba(255,215,0,0.7)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI*2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      for (let i=0; i<100; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      particlesArray.forEach(p => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', ()=>{
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    });
