(() => {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Menu Toggle (demo)
  const menuBtn = qs('#menuBtn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      alert('Mobile navigation system is active. Full menu overlay under development for this demo.');
    });
  }

  // GET FREE AUDIT -> Dedicated page redirect (clean, scalable, no inline JS)
  // Uses a button so it can't be blocked by mailto restrictions.
  document.addEventListener('DOMContentLoaded', () => {
    // Hero CTA: redirect to the premium audit page
    const auditBtn = document.getElementById('getFreeAudit');
    if (auditBtn) {
      auditBtn.addEventListener('click', () => {
        window.location.href = 'contact-sales.html';
      });
    }

    // Contact Sales: Mailto redirect logic
    const auditForm = document.getElementById('auditForm');
    if (auditForm) {
      // The button is now a direct link, but we'll keep the submit listener 
      // as a fallback or for form validation if needed.
      auditForm.addEventListener('submit', (e) => {
        // Validation could go here
      });
    }
  });

  // Comparison Slider Logic
  function initSlider(containerId, afterId, handleId) {
    const container = qs('#' + containerId);
    const after = qs('#' + afterId);
    const handle = qs('#' + handleId);
    if (!container || !after || !handle) return;

    const move = (e) => {
      let x = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
      let rect = container.getBoundingClientRect();
      let position = ((x - rect.left) / rect.width) * 100;
      position = Math.max(0, Math.min(100, position));
      after.style.width = position + '%';
      handle.style.left = position + '%';
    };

    container.addEventListener('mousemove', move);
    container.addEventListener('touchmove', move, { passive: true });
  }

  // initSlider('heroSlider', 'heroSliderAfter', 'heroSliderHandle'); // Removed for 3D Hero
  initSlider('mainSlider', 'mainSliderAfter', 'mainSliderHandle');
  initSlider('renderSlider', 'renderSliderAfter', 'renderSliderHandle');
  initSlider('aiSlider', 'aiSliderAfter', 'aiSliderHandle');

  // Smooth Scroll Active States
  window.addEventListener('scroll', () => {
    const sections = qsa('section');
    const navItems = qsa('.nav-link');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= sectionTop - 120) current = section.getAttribute('id');
    });

    navItems.forEach(item => {
      item.classList.remove('text-accent');
      const href = item.getAttribute('href');
      if (href && href.startsWith('#') && href.slice(1) === current) item.classList.add('text-accent');
    });
  }, { passive: true });

  // Reveal observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

  qsa('.reveal-3d').forEach(el => revealObserver.observe(el));

  // Subtle fade
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  qsa('.glass:not(.reveal-3d):not(.pricing-card-3d), h1, h2, .comparison-slider').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
    fadeObserver.observe(el);
  });

  // Services cards: stable lift + hotspot only
  qsa('.card-hover:not(.pricing-card-3d)').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
      card.style.transform = `translateY(-12px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `translateY(0)`;
      card.style.setProperty('--mx', `50%`);
      card.style.setProperty('--my', `50%`);
    });
  });

  // Cursor tracking glow + pointer ring + dot (desktop only)
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const cursorGlow = document.createElement('div');
  cursorGlow.id = 'cursorGlow';
  document.body.appendChild(cursorGlow);

  const cursorRing = document.createElement('div');
  cursorRing.id = 'cursorRing';
  cursorRing.classList.add('ring-pulse');
  document.body.appendChild(cursorRing);

  const cursorDot = document.createElement('div');
  cursorDot.id = 'cursorDot';
  document.body.appendChild(cursorDot);

  let glowX = 0, glowY = 0, targetX = 0, targetY = 0;
  let ringX = 0, ringY = 0, ringTargetX = 0, ringTargetY = 0;
  let dotX = 0, dotY = 0, dotTargetX = 0, dotTargetY = 0;

  if (!isCoarsePointer) {
    const animateCursorFx = () => {
      glowX += (targetX - glowX) * 0.14;
      glowY += (targetY - glowY) * 0.14;
      cursorGlow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
      cursorGlow.style.setProperty('--px', `${targetX - glowX}px`);
      cursorGlow.style.setProperty('--py', `${targetY - glowY}px`);

      ringX += (ringTargetX - ringX) * 0.22;
      ringY += (ringTargetY - ringY) * 0.22;
      cursorRing.style.transform = `translate3d(${ringX - 21}px, ${ringY - 21}px, 0)`;
      cursorRing.style.setProperty('--rx', `${ringX - 21}px`);
      cursorRing.style.setProperty('--ry', `${ringY - 21}px`);

      dotX += (dotTargetX - dotX) * 0.45;
      dotY += (dotTargetY - dotY) * 0.45;
      cursorDot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0)`;

      requestAnimationFrame(animateCursorFx);
    };

    requestAnimationFrame(animateCursorFx);

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      ringTargetX = e.clientX;
      ringTargetY = e.clientY;
      dotTargetX = e.clientX;
      dotTargetY = e.clientY;
      cursorGlow.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorDot.style.opacity = '1';
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
      cursorRing.style.opacity = '0';
      cursorDot.style.opacity = '0';
    });
  } else {
    cursorGlow.style.display = 'none';
    cursorRing.style.display = 'none';
    cursorDot.style.display = 'none';
  }

  // Scroll progress + global VFX parallax
  const scrollProgress = qs('#scrollProgress');
  const vfxScene = qs('#vfxScene');
  const vfxObjects = vfxScene ? qsa('.vfx-obj', vfxScene) : [];

  const updateScrollFx = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const scrollHeight = (doc.scrollHeight - doc.clientHeight) || 1;
    const progress = Math.min(1, Math.max(0, scrollTop / scrollHeight));
    if (scrollProgress) scrollProgress.style.width = `${progress * 100}%`;

    if (vfxScene) {
      const swayX = Math.sin(progress * Math.PI * 2) * 6;
      const swayY = Math.cos(progress * Math.PI * 2) * 4;
      vfxScene.style.transform = `translate3d(${swayX}px, ${swayY}px, 0)`;
    }

    if (vfxObjects.length) {
      vfxObjects.forEach((el) => {
        const depth = parseFloat(el.getAttribute('data-depth') || '0.08');
        const y = -scrollTop * depth;
        const x = (depth - 0.1) * 28;
        el.style.translate = `${x}px ${y}px`;
      });
    }
  };

  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      window.requestAnimationFrame(() => {
        updateScrollFx();
        scrollTick = false;
      });
      scrollTick = true;
    }
  }, { passive: true });
  updateScrollFx();

  // Animate chart bars when in view
  const chartBars = qs('#chart-bars');
  if (chartBars) {
    const chartObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.bar-animate');
          bars.forEach((bar, index) => {
            bar.style.animationDelay = `${index * 0.15}s`;
            bar.style.animationPlayState = 'running';
          });
        }
      });
    }, { threshold: 0.5 });

    chartObserver.observe(chartBars);
  }

  // Project Vault Image Cycler
  qsa('.vault-card').forEach(card => {
    const images = JSON.parse(card.dataset.images || '[]');
    const imgEl = qs('.vault-img', card);
    let currentIndex = 0;
    if (images.length > 1 && imgEl) {
      setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        imgEl.src = images[currentIndex];
      }, 1500);
    }
  });

  // AI Context Cycler (Video Editing, Motion Graphics, VFX)
  const aiContexts = [
    { label: 'Video Editing', icon: 'fa-clapperboard' },
    { label: 'Motion Graphics', icon: 'fa-bezier-curve' },
    { label: 'VFX & Compositing', icon: 'fa-wand-magic-sparkles' }
  ];

  let aiContextIndex = 0;
  const aiIconContainer = qs('#aiIconContainer');
  const aiContextLabel = qs('#aiContextLabel');

  if (aiIconContainer && aiContextLabel) {
    setInterval(() => {
      aiContextIndex = (aiContextIndex + 1) % aiContexts.length;
      const context = aiContexts[aiContextIndex];
      aiIconContainer.innerHTML = `<i class="fas ${context.icon} text-accent"></i>`;
      aiContextLabel.textContent = context.label;
      aiIconContainer.style.transform = 'scale(0.8)';
      setTimeout(() => {
        aiIconContainer.style.transform = 'scale(1)';
      }, 250);
    }, 4000);
  }

  // Three.js 3D Model Logic for AI Section
  const initAI3D = () => {
    const container = qs('#ai3dContainer');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.powerPreference = "high-performance";
    container.appendChild(renderer.domElement);

    // Create a group to hold everything
    const brainGroup = new THREE.Group();
    scene.add(brainGroup);

    // Create Neural Network Nodes
    const nodesCount = 100;
    const nodesGeometry = new THREE.SphereGeometry(0.04, 8, 8);
    const nodesMaterial = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    const nodes = [];

    for (let i = 0; i < nodesCount; i++) {
      const node = new THREE.Mesh(nodesGeometry, nodesMaterial);
      const r = 2;
      const phi = Math.acos(-1 + (2 * i) / nodesCount);
      const theta = Math.sqrt(nodesCount * Math.PI) * phi;
      
      node.position.set(
        r * Math.cos(theta) * Math.sin(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(phi)
      );
      
      node.originalPosition = node.position.clone();
      brainGroup.add(node);
      nodes.push(node);
    }

    // Create Connecting Lines (Neural Pathways)
    const linesMaterial = new THREE.LineBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.15 });
    const connections = [];

    for (let i = 0; i < nodesCount; i++) {
      for (let j = i + 1; j < nodesCount; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 1.2) {
          const geometry = new THREE.BufferGeometry().setFromPoints([nodes[i].position, nodes[j].position]);
          const line = new THREE.Line(geometry, linesMaterial);
          brainGroup.add(line);
          connections.push({ line, i, j });
        }
      }
    }

    // Central Core Pulse
    const coreGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const coreMat = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        color: { value: new THREE.Color(0xfbbf24) }
      },
      transparent: true,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.7 - dot(vNormal, vec3(0, 0, 1.0)), 4.0);
          gl_FragColor = vec4(color, intensity * (0.5 + 0.5 * sin(time * 2.0)));
        }
      `
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    camera.position.z = 5;

    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) / 500;
      mouseY = (e.clientY - window.innerHeight / 2) / 500;
    });

    const animate = (time) => {
      requestAnimationFrame(animate);
      const t = time * 0.001;
      
      coreMat.uniforms.time.value = t;
      brainGroup.rotation.y += 0.002;
      brainGroup.rotation.x += 0.001;

      // Animate nodes and lines
      nodes.forEach((node, idx) => {
        const offset = Math.sin(t + idx) * 0.1;
        node.position.copy(node.originalPosition).multiplyScalar(1 + offset);
      });

      connections.forEach(conn => {
        const positions = conn.line.geometry.attributes.position.array;
        positions[0] = nodes[conn.i].position.x;
        positions[1] = nodes[conn.i].position.y;
        positions[2] = nodes[conn.i].position.z;
        positions[3] = nodes[conn.j].position.x;
        positions[4] = nodes[conn.j].position.y;
        positions[5] = nodes[conn.j].position.z;
        conn.line.geometry.attributes.position.needsUpdate = true;
      });

      // Camera parallax
      brainGroup.rotation.y += (mouseX - brainGroup.rotation.y) * 0.05;
      brainGroup.rotation.x += (mouseY - brainGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    animate(0);
  };

  // Three.js 3D Model Logic for Hero Section (Spline Style)
  // Upgraded: aggressive, colorful “AI Neon Core” (shader + wireframe + particles)
  const initHero3D = () => {
    const container = qs('#hero3dContainer');
    if (!container || typeof THREE === 'undefined') return;

    // Prevent duplicate canvases on hot reload / back-forward cache
    container.querySelectorAll('canvas').forEach(c => c.remove());

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.powerPreference = "high-performance";
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    // Lights (neutral premium)
    scene.add(new THREE.AmbientLight(0xffffff, 0.35));

    const lightKey = new THREE.PointLight(0xffffff, 10, 30);
    lightKey.position.set(6, 4, 7);
    scene.add(lightKey);

    const lightAmber = new THREE.PointLight(0xfbbf24, 12, 25);
    lightAmber.position.set(-1, 6, 4);
    scene.add(lightAmber);

    const lightFill = new THREE.PointLight(0xfff1c7, 6, 30);
    lightFill.position.set(-6, -3, 6);
    scene.add(lightFill);

    // Shader “neon core” (spiky + rainbow)
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 5);
    const coreUniforms = {
      time: { value: 0 },
      strength: { value: 0.26 }
    };

    const coreMat = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      vertexShader: `
        uniform float time;
        uniform float strength;
        varying vec3 vPos;
        varying vec3 vN;

        float hash(vec3 p){
          p = fract(p * 0.3183099 + vec3(0.1,0.2,0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main(){
          vN = normalize(normalMatrix * normal);
          vec3 p = position;

          // Spiky displacement (aggressive but smooth)
          float n = sin(p.x * 3.0 + time * 1.3) * sin(p.y * 3.6 + time * 1.1) * sin(p.z * 2.7 + time * 1.6);
          float h = hash(normalize(p) + time * 0.08);
          float spike = mix(n, (h - 0.5) * 2.0, 0.55);
          p += normal * spike * strength;

          vPos = p;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        varying vec3 vPos;
        varying vec3 vN;

        vec3 hsv2rgb(vec3 c){
          vec4 K = vec4(1.0, 2.0/3.0, 1.0/3.0, 3.0);
          vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
          return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
        }

        void main(){
          // Neutral warm tone flow (amber/gold), not rainbow
          float hue = 0.10 + 0.04 * sin(time * 0.45 + vPos.y * 1.3 + vPos.x * 0.9);
          float sat = 0.55;
          float val = 1.0;
          vec3 col = hsv2rgb(vec3(hue, sat, val));

          // Rim glow (soft warm)
          float rim = pow(1.0 - max(0.0, dot(normalize(vN), vec3(0.0, 0.0, 1.0))), 3.0);
          col += rim * vec3(1.0, 0.82, 0.30);

          // Subtle pulse
          float pulse = 0.78 + 0.22 * sin(time * 1.8);
          float alpha = 0.90;
          gl_FragColor = vec4(col * pulse, alpha);
        }
      `
    });

    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    modelGroup.add(coreMesh);

    // Additive outer glow shell
    const glowMat = new THREE.ShaderMaterial({
      uniforms: { time: coreUniforms.time },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float time;
        varying vec3 vN;
        void main(){
          vN = normalize(normalMatrix * normal);
          vec3 p = position * (1.06 + 0.02 * sin(time * 2.0));
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        varying vec3 vN;
        void main(){
          float rim = pow(1.0 - max(0.0, dot(normalize(vN), vec3(0.0, 0.0, 1.0))), 4.0);
          vec3 warm = vec3(1.0, 0.85, 0.55);
          vec3 col = warm * (0.55 + 0.25 * sin(time * 0.6));
          col += vec3(1.0, 0.92, 0.70) * (rim * 0.65);
          gl_FragColor = vec4(col, rim * 0.32);
        }
      `
    });

    const glowMesh = new THREE.Mesh(coreGeo, glowMat);
    modelGroup.add(glowMesh);

    // Wireframe overlay (neon grid feel)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending
    });
    const wireMesh = new THREE.Mesh(coreGeo, wireMat);
    modelGroup.add(wireMesh);

    // Particle halo
    const pCount = 900;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    const pCol = new Float32Array(pCount * 3);
    const color = new THREE.Color();

    for (let i = 0; i < pCount; i++) {
      const r = 2.6 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pPos[i * 3 + 0] = x;
      pPos[i * 3 + 1] = y;
      pPos[i * 3 + 2] = z;

      // Neutral warm palette (amber → soft white)
      const h = 0.10 + (Math.random() * 0.05);
      const s = 0.45 + (Math.random() * 0.25);
      const l = 0.60 + (Math.random() * 0.15);
      color.setHSL(h, s, l);
      pCol[i * 3 + 0] = color.r;
      pCol[i * 3 + 1] = color.g;
      pCol[i * 3 + 2] = color.b;
    }

    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(pGeo, pMat);
    modelGroup.add(particles);

    // Orbiting shards (aggressive accents)
    const shardGeo = new THREE.OctahedronGeometry(0.26, 0);
    const shards = [];
    const shardCount = 16;
    for (let i = 0; i < shardCount; i++) {
      const hue = 0.10 + Math.random() * 0.05; // warm amber band
      const sat = 0.35 + Math.random() * 0.25;
      const lit = 0.55 + Math.random() * 0.18;
      const base = new THREE.Color().setHSL(hue, sat, lit);
      const emiss = new THREE.Color().setHSL(hue, sat * 0.8, Math.min(0.75, lit + 0.12));

      const m = new THREE.MeshStandardMaterial({
        color: base,
        emissive: emiss,
        emissiveIntensity: 0.45,
        metalness: 0.28,
        roughness: 0.35
      });

      const shard = new THREE.Mesh(shardGeo, m);
      const angle = (i / shardCount) * Math.PI * 2;
      shard.position.set(Math.cos(angle) * 3.6, (Math.random() - 0.5) * 1.8, Math.sin(angle) * 3.6);
      shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      shard.userData = { angle, speed: 0.35 + Math.random() * 0.55, bob: Math.random() * 2.0 };
      modelGroup.add(shard);
      shards.push(shard);
    }

    camera.position.z = 7.8;

    // Interaction
    let mouseX = 0;
    let mouseY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    let userTargetRotX = 0;
    let userTargetRotY = 0;
    let userRotX = 0;
    let userRotY = 0;

    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      if (!isDragging) {
        mouseX = (e.clientX - centerX) / 900;
        mouseY = (e.clientY - centerY) / 900;
        return;
      }

      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      userTargetRotY += dx * 0.008;
      userTargetRotX += dy * 0.008;
      prevX = e.clientX;
      prevY = e.clientY;
    });

    const animate = (time) => {
      requestAnimationFrame(animate);
      const t = time * 0.001;

      coreUniforms.time.value = t;

      // Gentle camera-like parallax
      modelGroup.position.x += (mouseX - modelGroup.position.x) * 0.06;
      modelGroup.position.y += (-mouseY - modelGroup.position.y) * 0.06;

      // User rotation easing + aggressive auto-rotation
      userRotX += (userTargetRotX - userRotX) * 0.12;
      userRotY += (userTargetRotY - userRotY) * 0.12;

      const autoX = Math.sin(t * 0.7) * 0.12;
      const autoY = t * 0.65;
      modelGroup.rotation.x = autoX + userRotX;
      modelGroup.rotation.y = autoY + userRotY;

      // Wireframe subtle warm shift (stay near amber)
      wireMat.color.setHSL(0.10 + 0.03 * Math.sin(t * 0.6), 0.55, 0.72);

      // Particle swirl
      particles.rotation.y = -t * 0.35;
      particles.rotation.x = t * 0.12;

      // Shards orbit
      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        const a = s.userData.angle + t * s.userData.speed;
        s.position.x = Math.cos(a) * 3.7;
        s.position.z = Math.sin(a) * 3.7;
        s.position.y = Math.sin(t * 1.6 + s.userData.bob) * 0.55;
        s.rotation.x += 0.01;
        s.rotation.y += 0.015;
      }

      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    animate(0);
  };

  window.addEventListener('load', () => {
    initAI3D();
    initHero3D();
  });

  // Project Vault continuous & directional control (mouse position controls speed + direction)
  const vaultTrack = qs('.vault-scroll-container');
  const vaultOuter = vaultTrack ? vaultTrack.parentElement : null;
  let vaultMinTranslate = 0;
  let vaultPosition = 0;
  let vaultTargetSpeed = -1.2;
  let vaultCurrentSpeed = -1.2;
  let isMouseOverVault = false;

  const updateVaultBounds = () => {
    if (!vaultTrack || !vaultOuter) return;
    vaultMinTranslate = Math.min(0, vaultOuter.clientWidth - vaultTrack.scrollWidth);
  };

  const animateVault = () => {
    vaultCurrentSpeed += (vaultTargetSpeed - vaultCurrentSpeed) * 0.05;
    vaultPosition += vaultCurrentSpeed;

    if (vaultPosition < vaultMinTranslate) vaultPosition = vaultMinTranslate;
    if (vaultPosition > 0) vaultPosition = 0;

    if (vaultTrack) vaultTrack.style.transform = `translateX(${vaultPosition}px)`;
    requestAnimationFrame(animateVault);
  };

  const handleVaultMove = (event) => {
    if (!vaultOuter) return;
    isMouseOverVault = true;
    const rect = vaultOuter.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    // -8..8
    vaultTargetSpeed = (relX - 0.5) * 16;
  };

  const handleVaultLeave = () => {
    isMouseOverVault = false;
    vaultTargetSpeed = vaultCurrentSpeed > 0 ? 1.2 : -1.2;
  };

  if (vaultTrack && vaultOuter) {
    window.addEventListener('resize', updateVaultBounds);
    vaultOuter.addEventListener('mousemove', handleVaultMove);
    vaultOuter.addEventListener('mouseleave', handleVaultLeave);
    updateVaultBounds();
    requestAnimationFrame(animateVault);
  }
})();
