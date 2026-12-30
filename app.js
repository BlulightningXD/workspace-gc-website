(function () {
  'use strict';

  var REPO = 'SniperScript/workspace-gc-vscode';
  var state = {
    version: 'v1.0.2',
    vsixName: 'workspace-gc-1.0.2.vsix',
    vsixUrl: 'https://github.com/' + REPO + '/releases/download/v1.0.2/workspace-gc-1.0.2.vsix',
    activeOs: 'powershell',
    activeChan: 'general',
    following: true,
    aiFixed: false,
    rolledBack: false
  };

  /* 1. Reduced-Motion Guard & Ambient Video */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var heroVideo = document.getElementById('heroVideo');
  if (reduceMotion && heroVideo && typeof heroVideo.pause === 'function') {
    heroVideo.pause();
    heroVideo.removeAttribute('autoplay');
  }

  /* 2. Mobile Burger Menu (Template Logic + Focus Restoration) */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  var overlay = document.getElementById('overlay');

  function setMenu(open) {
    if (!burger || !menu || !overlay) return;
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    overlay.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (open) {
      var firstLink = menu.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  }

  if (burger && menu && overlay) {
    burger.addEventListener('click', function () {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    overlay.addEventListener('click', function () {
      setMenu(false);
      burger.focus();
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        burger.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 720 && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* 3. Hero Animated Counters (Template Cubic Ease-Out) */
  var statVals = Array.prototype.slice.call(document.querySelectorAll('.val'));
  function animateCounter(el, idx) {
    var target = parseFloat(el.dataset.t || '0');
    var decimals = parseInt(el.dataset.d || '0', 10);
    var suffix = el.dataset.s || '';
    var duration = 1450 + idx * 85;
    function formatVal(v) {
      return v.toFixed(decimals) + suffix;
    }
    if (reduceMotion) {
      el.textContent = formatVal(target);
      return;
    }
    setTimeout(function () {
      var start = performance.now();
      (function tick(now) {
        var p = Math.min(1, (now - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatVal(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    }, 450 + idx * 90);
  }

  var statsStarted = false;
  function triggerStats() {
    if (statsStarted) return;
    statsStarted = true;
    statVals.forEach(animateCounter);
  }

  var statsEl = document.getElementById('stats');
  if ('IntersectionObserver' in window && statsEl) {
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          triggerStats();
          obs.disconnect();
        }
      });
    }, { threshold: 0.25 }).observe(statsEl);
  } else {
    triggerStats();
  }

  /* 4. Scroll-Reveal & Active 3-Dot Navigation Sync */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal-on-scroll'));
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObs = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('[data-nav]'));
  var sectionIds = ['home', 'demo', 'features', 'security', 'install'];
  if ('IntersectionObserver' in window) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('data-nav') === id);
          });
        }
      });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
    sectionIds.forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) navObs.observe(sec);
    });
  }

  /* 5. Interactive VS Code + Workspace Group Chat Live Demo */
  var demoChannels = {
    general: [
      {
        author: 'PeerBob',
        color: 'cyan',
        time: '12:24',
        html: 'Pushed the 3-way merge handler in <code>src/federation.ts:8-10</code>, running the test suite now:'
          + '<div class="demo-term">'
          + '<div class="demo-term-head"><span>/run npm test</span><span class="exit-pill err">EXIT 1</span></div>'
          + '<div class="demo-term-body">FAIL tests/merge.test.mjs\nAssertionError: expected conflict sidecar to preserve local UTF-8 BOM</div>'
          + '</div>'
          + '<div class="demo-actions"><button type="button" class="mini-btn primary" data-demo-action="fix">Ask AI to Fix</button></div>'
      },
      {
        author: 'Local AI (Shared by HostAlice)',
        color: 'green',
        ai: true,
        time: '12:24',
        html: 'Streamed via Host Local AI (<code>0$</code> cost): Stripped leading UTF-8 BOM before LCS hunk comparison in <code>src/mergeEngine.ts</code> and synced to all 3 peers.'
          + '<div class="demo-actions">'
          + '<span class="gc-badge">Checkpoint · 2 files</span>'
          + '<button type="button" class="mini-btn" data-demo-action="diff">View Diff</button>'
          + '<button type="button" class="mini-btn" data-demo-action="rollback">Rollback</button>'
          + '</div>'
      }
    ],
    backend: [
      {
        author: 'System · Continuity Engine',
        color: 'violet',
        ai: true,
        time: '12:26',
        html: '<strong>HostAlice</strong> closed VS Code — elected <strong>Co-Host: PeerCharlie</strong> automatically. Live chat, AI &amp; 3-way file sync remain active (2 items queued for Primary Host).'
      },
      {
        author: 'PeerCharlie',
        color: 'cyan',
        time: '12:26',
        html: 'Auto-merged my edits on line 42 with Bob&#39;s edits on line 9 — zero conflicts! Assigning final benchmark task to <code>@neon</code> on the Mission Board.'
      },
      {
        author: 'Gemini Neon (via PeerCharlie)',
        color: 'violet',
        ai: true,
        time: '12:27',
        html: 'Mission Board task <strong>[Benchmark WebSocket reconnect]</strong> marked <code>done</code>. Delegating unit test coverage to <code>@local-ai</code> (depth=1 cap).'
      }
    ],
    solo: [
      {
        author: 'You (Private #solo · Not logged to room)',
        color: '',
        time: '12:28',
        html: '@local-ai explain how <code>reconcileRoom</code> interacts with our auth token rotation across all my open Group Chats.'
      },
      {
        author: 'Host Shared Local AI',
        color: 'green',
        ai: true,
        time: '12:28',
        html: 'Using cross-group context: <code>reconcileRoom</code> replays queued messages signed with your room-scoped HMAC <code>memberToken</code> and deduplicates on <code>clientMsgId</code>. If an Admin rotated the invite while you were offline, the hub rejects stale tokens with HTTP 403.'
      }
    ]
  };

  var demoFeed = document.getElementById('demoFeed');
  var demoConnBadge = document.getElementById('demoConnBadge');
  var demoPromptInput = document.getElementById('demoPromptInput');

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderDemoFeed() {
    if (!demoFeed) return;
    var list = demoChannels[state.activeChan] || [];
    if (demoConnBadge) {
      if (state.activeChan === 'backend') {
        demoConnBadge.textContent = 'Co-Host: PeerCharlie (2)';
        demoConnBadge.className = 'gc-badge warn';
      } else if (state.activeChan === 'solo') {
        demoConnBadge.textContent = '100% Private Local AI';
        demoConnBadge.className = 'gc-badge';
      } else {
        demoConnBadge.textContent = 'Synced · 3/3 online';
        demoConnBadge.className = 'gc-badge';
      }
    }
    if (demoPromptInput) {
      var chName = state.activeChan === 'backend' ? '#backend-squad' : state.activeChan === 'solo' ? '#solo' : '#general';
      demoPromptInput.placeholder = 'Message ' + chName + ' or @local-ai / @neon / /recap...';
    }
    demoFeed.innerHTML = list.map(function (m) {
      return '<div class="gc-msg' + (m.ai ? ' ai' : '') + '">'
        + '<div class="gc-msg-head">'
        + '<span class="gc-author ' + (m.color || '') + '">' + escHtml(m.author) + '</span>'
        + '<span class="gc-time">' + escHtml(m.time) + '</span>'
        + '</div>'
        + '<div>' + m.html + '</div>'
        + '</div>';
    }).join('');
    demoFeed.scrollTop = demoFeed.scrollHeight;
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-demo-chan]')).forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.activeChan = btn.getAttribute('data-demo-chan') || 'general';
      Array.prototype.slice.call(document.querySelectorAll('[data-demo-chan]')).forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderDemoFeed();
    });
  });

  if (demoFeed) {
    demoFeed.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-demo-action]');
      if (!btn) return;
      var act = btn.getAttribute('data-demo-action');
      if (act === 'fix' && !state.aiFixed) {
        state.aiFixed = true;
        demoChannels.general.push({
          author: 'Gemini Neon · Auto-Fix',
          color: 'violet',
          ai: true,
          time: 'now',
          html: 'Patched BOM normalization &amp; re-ran <code>/run npm test</code>:'
            + '<div class="demo-term"><div class="demo-term-head"><span>/run npm test</span><span class="exit-pill ok">EXIT 0 · 248ms</span></div>'
            + '<div class="demo-term-body">PASS 22/22 cyberproof_multigc.test.mjs</div></div>'
        });
        renderDemoFeed();
      } else if (act === 'diff') {
        demoChannels[state.activeChan].push({
          author: 'VS Code Diff Viewer',
          color: 'cyan',
          ai: true,
          time: 'now',
          html: '<code>src/mergeEngine.ts</code>: <code>- const base = splitLines(baseText);</code> &rarr; <code>+ const base = splitLines(stripBom(baseText));</code>'
        });
        renderDemoFeed();
      } else if (act === 'rollback' && !state.rolledBack) {
        state.rolledBack = true;
        demoChannels[state.activeChan].push({
          author: 'System · Checkpoint Rollback',
          color: 'green',
          ai: true,
          time: 'now',
          html: 'Restored 2 files byte-for-byte from <code>.workspace-checkpoints/ckpt_01</code> and synced rollback to all room members.'
        });
        renderDemoFeed();
      }
    });
  }

  var btnToggleFollow = document.getElementById('btnToggleFollow');
  var followStatusText = document.getElementById('followStatusText');
  if (btnToggleFollow && followStatusText) {
    btnToggleFollow.addEventListener('click', function () {
      state.following = !state.following;
      btnToggleFollow.setAttribute('aria-pressed', String(state.following));
      btnToggleFollow.classList.toggle('paused', !state.following);
      followStatusText.textContent = state.following ? 'Following PeerBob' : 'Follow PeerBob';
    });
  }

  var btnSendSnippetDemo = document.getElementById('btnSendSnippetDemo');
  if (btnSendSnippetDemo) {
    btnSendSnippetDemo.addEventListener('click', function () {
      demoChannels[state.activeChan].push({
        author: 'You · Ctrl+Shift+G',
        color: '',
        time: 'now',
        html: 'Shared <code>src/federation.ts:8-10</code> (0 diagnostics) &mdash; <span class="gc-badge">Jump</span> <span class="gc-badge">Diff</span> <span class="gc-badge">Apply</span>'
      });
      renderDemoFeed();
    });
  }

  var btnDemoRecap = document.getElementById('btnDemoRecap');
  if (btnDemoRecap) {
    btnDemoRecap.addEventListener('click', function () {
      demoChannels[state.activeChan].push({
        author: 'Catch-Up /recap (Visible only to you)',
        color: 'violet',
        ai: true,
        time: 'now',
        html: '<strong>Summary:</strong> 4 messages, 2 files touched (<code>src/federation.ts</code>, <code>src/mergeEngine.ts</code>), 1 active checkpoint, 0 unresolved conflicts.'
      });
      renderDemoFeed();
    });
  }

  var demoForm = document.getElementById('demoForm');
  if (demoForm && demoPromptInput) {
    demoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = demoPromptInput.value.trim();
      if (!val) return;
      demoPromptInput.value = '';
      if (/^\/recap/i.test(val) && btnDemoRecap) {
        btnDemoRecap.click();
        return;
      }
      demoChannels[state.activeChan].push({
        author: 'You',
        color: '',
        time: 'now',
        html: escHtml(val)
      });
      renderDemoFeed();

      if (/@(local|ai|neon|carbon|helium|claude|gemini)/i.test(val) || state.activeChan === 'solo') {
        var isLocal = /@(local|ai)/i.test(val) || state.activeChan === 'solo';
        setTimeout(function () {
          demoChannels[state.activeChan].push({
            author: isLocal ? 'Local AI' : 'Gemini Neon (Medium)',
            color: isLocal ? 'green' : 'violet',
            ai: true,
            time: 'now',
            html: 'Checked <code>src/federation.ts</code> in the jailed workspace &mdash; ready to apply edits with an automatic rollback checkpoint.'
          });
          renderDemoFeed();
        }, 380);
      }
    });
  }

  renderDemoFeed();

  /* 6. OS Install Tabs & 1-Click Copy CLI */
  var cliCode = document.getElementById('cliCode');
  var cliLabel = document.getElementById('cliLabel');
  var btnCopyCli = document.getElementById('btnCopyCli');
  var copyBtnText = document.getElementById('copyBtnText');

  function getCliCommand(osKey) {
    if (osKey === 'unix') {
      return 'curl -fSL "' + state.vsixUrl + '" -o /tmp/workspace-gc.vsix && code --install-extension /tmp/workspace-gc.vsix --force';
    }
    if (osKey === 'source') {
      return 'git clone https://github.com/' + REPO + '.git && cd workspace-gc-vscode && npm install && npm run package && code --install-extension ./' + state.vsixName + ' --force';
    }
    return 'Invoke-WebRequest -Uri "' + state.vsixUrl + '" -OutFile "$env:TEMP\\workspace-gc.vsix"; code --install-extension "$env:TEMP\\workspace-gc.vsix" --force';
  }

  function updateCliView() {
    if (!cliCode || !cliLabel) return;
    cliCode.textContent = getCliCommand(state.activeOs);
    cliLabel.textContent =
      state.activeOs === 'unix'
        ? 'macOS / Linux terminal installer (curl + VS Code CLI)'
        : state.activeOs === 'source'
          ? 'Clone, build & install from GitHub source'
          : 'One-line PowerShell installer (downloads & installs latest .vsix)';
  }

  Array.prototype.slice.call(document.querySelectorAll('[data-os]')).forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.activeOs = tab.getAttribute('data-os') || 'powershell';
      Array.prototype.slice.call(document.querySelectorAll('[data-os]')).forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      updateCliView();
    });
  });

  if (btnCopyCli && copyBtnText) {
    btnCopyCli.addEventListener('click', function () {
      var cmd = getCliCommand(state.activeOs);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).then(function () {
          copyBtnText.textContent = 'Copied!';
          setTimeout(function () { copyBtnText.textContent = 'Copy Command'; }, 1800);
        }).catch(function () {});
      }
    });
  }

  /* 7. Auto-Sync Latest Version & .vsix Asset from GitHub Releases API */
  fetch('https://api.github.com/repos/' + REPO + '/releases/latest', {
    headers: { Accept: 'application/vnd.github+json' }
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (rel) {
      if (!rel || !rel.tag_name) return;
      state.version = rel.tag_name;
      var assets = Array.isArray(rel.assets) ? rel.assets : [];
      var vsix = null;
      for (var i = 0; i < assets.length; i += 1) {
        if (assets[i] && typeof assets[i].name === 'string' && /\.vsix$/i.test(assets[i].name)) {
          vsix = assets[i];
          break;
        }
      }
      if (vsix && vsix.browser_download_url) {
        state.vsixName = vsix.name;
        state.vsixUrl = vsix.browser_download_url;
      }

      Array.prototype.slice.call(document.querySelectorAll('.js-download-vsix')).forEach(function (a) {
        a.setAttribute('href', state.vsixUrl);
      });
      Array.prototype.slice.call(document.querySelectorAll('.js-version-cta')).forEach(function (el) {
        el.textContent = 'Get ' + state.version;
      });

      var heroBadge = document.getElementById('heroReleaseBadge');
      if (heroBadge) heroBadge.textContent = state.version + ' · VS Code + Antigravity + Local AI';

      var relTag = document.getElementById('relTag');
      if (relTag) relTag.textContent = state.version;

      var relTitle = document.getElementById('relTitle');
      if (relTitle) {
        relTitle.textContent = 'Workspace ' + state.version + ' — Shared Local AI Streaming, 3-Way Merge & Checkpoints';
      }

      var relDownloadLabel = document.getElementById('relDownloadLabel');
      if (relDownloadLabel) relDownloadLabel.textContent = 'Download ' + state.vsixName;

      var relPageLink = document.getElementById('relPageLink');
      if (relPageLink && rel.html_url) relPageLink.setAttribute('href', rel.html_url);

      var relSize = document.getElementById('relSize');
      if (relSize && vsix && vsix.size) {
        relSize.textContent = Math.round(vsix.size / 1024) + ' KB .vsix';
      }

      updateCliView();
    })
    .catch(function () {
      /* Fallback v1.0.2 links remain active offline */
    });
})();
