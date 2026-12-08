var USERS = {
  admin: { role: 'Admin', name: 'OIC Administrator' },
  encoder: { role: 'Encoder', name: 'Data Encoder' },
  viewer: { role: 'Viewer', name: 'LGU Viewer' },
  farmer: { role: 'Farmer', name: 'Juan Dela Cruz' }
};
var BRG = ['Poblacion', 'San Isidro', 'Del Rosario', 'Santa Cruz', 'Bagumbayan'];
var M = {
  farmers: {
    t: 'Farmers & Fisherfolk',
    f: [
      ['name', 'Full name'],
      ['type', 'Type', ['Farmer', 'Fisherfolk']],
      ['brgy', 'Barangay', BRG],
      ['area', 'Farm area (ha)', 'number'],
      ['phone', 'Contact no.']
    ],
    d: [
      ['Juan Dela Cruz', 'Farmer', 'Poblacion', 2.5, '0917-000-0001'],
      ['Maria Santos', 'Farmer', 'San Isidro', 1.8, '0917-000-0002'],
      ['Pedro Reyes', 'Fisherfolk', 'Del Rosario', 0, '0917-000-0003'],
      ['Ana Bautista', 'Farmer', 'Santa Cruz', 3.2, '0917-000-0004'],
      ['Luis Garcia', 'Farmer', 'Bagumbayan', 2.0, '0917-000-0005']
    ]
  },
  crops: {
    t: 'Crop Production',
    f: [
      ['farmer', 'Farmer'],
      ['crop', 'Crop', ['Rice', 'Corn', 'Banana', 'Coconut', 'Vegetables']],
      ['brgy', 'Barangay', BRG],
      ['area', 'Area planted (ha)', 'number'],
      ['yield', 'Yield (metric tons)', 'number'],
      ['season', 'Season', ['Wet 2026', 'Dry 2026']]
    ],
    d: [
      ['Juan Dela Cruz', 'Rice', 'Poblacion', 2.5, 11.2, 'Wet 2026'],
      ['Maria Santos', 'Rice', 'San Isidro', 1.8, 7.9, 'Wet 2026'],
      ['Ana Bautista', 'Corn', 'Santa Cruz', 3.2, 12.5, 'Wet 2026'],
      ['Luis Garcia', 'Rice', 'Bagumbayan', 2.0, 8.6, 'Wet 2026']
    ]
  },
  livestock: {
    t: 'Livestock & Poultry',
    f: [
      ['owner', 'Owner'],
      ['animal', 'Animal', ['Carabao', 'Cattle', 'Swine', 'Goat', 'Chicken']],
      ['count', 'Head count', 'number'],
      ['health', 'Health status', ['Healthy', 'Under treatment', 'Vaccinated']],
      ['brgy', 'Barangay', BRG]
    ],
    d: [
      ['Juan Dela Cruz', 'Carabao', 2, 'Healthy', 'Poblacion'],
      ['Maria Santos', 'Swine', 6, 'Vaccinated', 'San Isidro'],
      ['Ana Bautista', 'Chicken', 40, 'Healthy', 'Santa Cruz'],
      ['Luis Garcia', 'Goat', 5, 'Under treatment', 'Bagumbayan']
    ]
  },
  fisheries: {
    t: 'Fisheries & Aquaculture',
    f: [
      ['name', 'Fisherfolk'],
      ['act', 'Activity', ['Capture fishing', 'Tilapia pond', 'Milkfish pond']],
      ['catch', 'Catch / harvest (kg)', 'number'],
      ['brgy', 'Barangay', BRG],
      ['month', 'Month', ['Oct 2026', 'Nov 2026']]
    ],
    d: [
      ['Pedro Reyes', 'Capture fishing', 120, 'Del Rosario', 'Nov 2026'],
      ['Pedro Reyes', 'Capture fishing', 95, 'Del Rosario', 'Oct 2026']
    ]
  },
  inputs: {
    t: 'Input Distribution',
    f: [
      ['farmer', 'Beneficiary'],
      ['item', 'Item', ['Certified rice seeds', 'Fertilizer', 'Vegetable seeds', 'Fingerlings']],
      ['qty', 'Quantity', 'number'],
      ['brgy', 'Barangay', BRG],
      ['date', 'Date released', 'date']
    ],
    d: [
      ['Juan Dela Cruz', 'Certified rice seeds', 40, 'Poblacion', '2026-05-12'],
      ['Maria Santos', 'Fertilizer', 6, 'San Isidro', '2026-05-13'],
      ['Luis Garcia', 'Certified rice seeds', 40, 'Bagumbayan', '2026-05-14']
    ]
  },
  training: {
    t: 'Training & Extension',
    f: [
      ['title', 'Training title'],
      ['date', 'Date', 'date'],
      ['venue', 'Venue'],
      ['att', 'Attendees', 'number']
    ],
    d: [
      ['Integrated Pest Management', '2026-06-03', 'Municipal Hall', 32],
      ['Tilapia Culture Basics', '2026-07-15', 'Brgy. Hall, Del Rosario', 21]
    ]
  },
  requests: {
    t: 'Assistance Requests',
    f: [
      ['farmer', 'Farmer'],
      ['type', 'Request type', ['Seeds or fertilizer', 'Veterinary visit', 'Training slot', 'Damage report']],
      ['details', 'Details'],
      ['status', 'Status', ['Pending', 'Approved', 'Completed']]
    ],
    d: [['Maria Santos', 'Veterinary visit', 'Two swine need vaccination', 'Approved']]
  }
};
var K = Object.keys(M),
  DB = {},
  LOG = [],
  BK = null,
  ME = null,
  PG = 'dash';
var ART =
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 800' preserveAspectRatio='xMidYMax slice'><defs><linearGradient id='s' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#a9d8ea'/><stop offset='.62' stop-color='#f7e9b8'/></linearGradient><g id='p'><path d='M0 170 Q10 80 -10 0' stroke='#5b4636' stroke-width='9' fill='none'/><g stroke='#2f6b3a' stroke-width='7' fill='none' stroke-linecap='round'><path d='M-10 0 Q-60 -30 -90 10'/><path d='M-10 0 Q-40 -50 -80 -40'/><path d='M-10 0 Q40 -40 80 0'/><path d='M-10 0 Q20 -60 65 -50'/><path d='M-10 0 Q-10 -50 0 -75'/></g></g></defs><rect width='1200' height='800' fill='url(#s)'/><circle cx='900' cy='330' r='70' fill='#fbd66b' opacity='.9'/><g fill='#fff' opacity='.7'><ellipse cx='240' cy='130' rx='110' ry='26'/><ellipse cx='330' cy='150' rx='80' ry='20'/><ellipse cx='780' cy='95' rx='120' ry='24'/><ellipse cx='1000' cy='160' rx='90' ry='20'/></g><path d='M0 480 L260 360 L420 280 L520 305 L610 215 L700 300 L840 340 L1000 400 L1200 440 L1200 500 L0 500Z' fill='#7aa595'/><path d='M0 505 C200 430 380 450 560 485 C760 515 960 440 1200 490 L1200 560 L0 560Z' fill='#5f9a6e'/><path d='M1010 485 L1060 448 L1110 485Z' fill='#b08d57'/><rect x='1022' y='485' width='76' height='30' fill='#8a6a3c'/><path d='M0 505 Q300 470 600 497 T1200 487 V575 H0Z' fill='#9ccc65'/><path d='M0 565 Q300 520 600 552 T1200 540 V645 H0Z' fill='#7cb342'/><path d='M640 612 Q900 575 1200 600 L1200 650 Q900 625 600 652Z' fill='#d9a521' opacity='.8'/><path d='M0 625 Q320 575 640 614 T1200 600 V725 H0Z' fill='#689f38'/><path d='M0 705 Q320 650 640 692 T1200 677 V800 H0Z' fill='#558b2f'/><g stroke='#3f7a2c' stroke-width='2' fill='none' opacity='.35'><path d='M0 535 Q300 498 600 525 T1200 515'/><path d='M0 595 Q300 548 600 580 T1200 568'/><path d='M0 660 Q320 612 640 650 T1200 636'/><path d='M0 740 Q320 690 640 730 T1200 715'/><path d='M0 770 Q320 722 640 760 T1200 746'/></g><use href='#p' x='150' y='330'/><use href='#p' x='1130' y='360' transform='translate(1130 360) scale(.75) translate(-1130 -360)'/></svg>";
document.documentElement.style.setProperty('--art', 'url("data:image/svg+xml,' + encodeURIComponent(ART) + '")');
var DH = 'd3ad9315b7be5dd53b31a273b3b3aba5defe700808305aa16a3062b76658a791';
function defAcc() {
  return [
    ['admin', 'OIC Administrator', 'Admin', DH, 'Active'],
    ['encoder', 'Data Encoder', 'Encoder', DH, 'Active'],
    ['viewer', 'LGU Viewer', 'Viewer', DH, 'Active'],
    ['farmer', 'Juan Dela Cruz', 'Farmer', DH, 'Active']
  ];
}
function hash(s) {
  return crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (b) {
    return Array.from(new Uint8Array(b))
      .map(function (x) {
        return x.toString(16).padStart(2, '0');
      })
      .join('');
  });
}
function pacc() {
  return (DB.accounts || []).filter(function (a) {
    return a[4] == 'Pending';
  }).length;
}
function defaults() {
  DB = {};
  DB.accounts = defAcc();
  K.forEach(function (k) {
    DB[k] = M[k].d.map(function (r) {
      return r.slice();
    });
  });
}
defaults();
var STORE = null,
  MODE = 'local',
  READY = false,
  myT = 0;
function pend() {
  return DB.requests.filter(function (r) {
    return r[3] == 'Pending';
  }).length;
}
function snap() {
  return JSON.stringify({ DB: DB, LOG: LOG.slice(0, 80), BK: BK });
}
function save() {
  var s = snap(),
    t = Date.now();
  myT = t;
  if (STORE) {
    if (!READY) return;
    STORE.set({ s: s, by: ME ? ME.name : '', t: t }).catch(function () {
      MODE = 'local';
      STORE = null;
      mode();
    });
    return;
  }
  try {
    localStorage.setItem('aims_state', JSON.stringify({ s: s, t: t }));
  } catch (e) {}
}
function mode() {
  var e = $('mode');
  if (e)
    e.textContent = MODE == 'shared' ? 'Live: shared with all accounts' : 'Local: shared across tabs of this browser';
}
function incoming(d) {
  if (!d || !d.s || d.t == myT) return;
  var pr = DB.requests.length,
    old = JSON.stringify(DB.requests);
  try {
    var o = JSON.parse(d.s);
    DB = o.DB;
    if (!DB.accounts) DB.accounts = defAcc();
    LOG = o.LOG || [];
    BK = o.BK || null;
  } catch (e) {
    return;
  }
  if (!ME) return;
  if (DB.requests.length > pr && ME.role != 'Farmer') toast('New assistance request received');
  else if (JSON.stringify(DB.requests) != old && ME.role == 'Farmer') toast('Your requests were updated by the office');
  var a = document.activeElement;
  if (!(a && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName))) go(PG);
}
try {
  var ls = localStorage.getItem('aims_state');
  if (ls) {
    var o0 = JSON.parse(JSON.parse(ls).s);
    DB = o0.DB;
    if (!DB.accounts) DB.accounts = defAcc();
    LOG = o0.LOG || [];
    BK = o0.BK || null;
  }
} catch (e) {}
window.addEventListener('storage', function (e) {
  if (e.key == 'aims_state' && !STORE && e.newValue) {
    try {
      incoming(JSON.parse(e.newValue));
    } catch (x) {}
  }
});
try {
  if (window.claude && claude.use)
    claude
      .use('db')
      .then(function (db) {
        if (!db) return;
        STORE = db.doc('aims/state');
        STORE.onSnapshot(
          function (sn) {
            READY = true;
            MODE = 'shared';
            if (sn.exists) incoming(sn.data());
            mode();
          },
          function () {
            MODE = 'local';
            STORE = null;
            mode();
          }
        );
      })
      .catch(function () {});
} catch (e) {}
document.addEventListener('click', function (e) {
  if (e.target.id == 'rdd' && ME && ME.role == 'Admin') {
    defaults();
    LOG = [];
    BK = null;
    log('Demo data reset');
    toast('Demo data reset');
    go('rep');
  }
});
function signout() {
  log('Signed out');
  ME = null;
  PG = 'dash';
  $('app').style.display = 'none';
  $('login').style.display = 'block';
  $('pw').value = '';
  $('lerr').textContent = '';
}
document.addEventListener('click', function (e) {
  var d = e.target.dataset && e.target.dataset.demo;
  if (d) {
    $('u').value = d;
    $('pw').value = 'demo123';
    $('pw').focus();
  }
});
var bv = $('bgv');
if (bv) {
  bv.muted = true;
  var bp = bv.play();
  if (bp && bp.catch) bp.catch(function () {});
}
$('rb').innerHTML = BRG.map(function (b) {
  return '<option>' + b + '</option>';
}).join('');
$('shr').onclick = function () {
  var r = $('reg');
  r.style.display = r.style.display == 'none' ? 'block' : 'none';
};
$('rgs').onclick = function () {
  var n = $('rn').value.trim(),
    u = $('ru').value.trim().toLowerCase(),
    p = $('rw').value,
    e = $('rge');
  if (!n || !$('rp').value.trim() || !u || !p) {
    e.textContent = 'Fill in every field before submitting.';
    return;
  }
  if (!/^[a-z0-9_]{3,20}$/.test(u)) {
    e.textContent = 'Username must be 3 to 20 letters, numbers, or underscores.';
    return;
  }
  if (p.length < 6) {
    e.textContent = 'Password must be at least 6 characters.';
    return;
  }
  if (p !== $('rw2').value) {
    e.textContent = 'Passwords do not match. Retype them.';
    return;
  }
  if (
    DB.accounts.some(function (a) {
      return a[0] == u;
    })
  ) {
    e.textContent = 'That username is taken. Choose another.';
    return;
  }
  hash(p)
    .then(function (h) {
      DB.accounts.push([
        u,
        n,
        'Farmer',
        h,
        'Pending',
        { type: $('rt2').value, brgy: $('rb').value, phone: $('rp').value.trim() }
      ]);
      log('Online registration submitted by ' + u);
      e.textContent = '';
      $('reg').style.display = 'none';
      $('lerr').textContent = '';
      $('lok').textContent = 'Registration submitted. You can sign in once the office approves your account.';
    })
    .catch(function () {
      e.textContent = 'This browser cannot process passwords here.';
    });
};
document.addEventListener('click', function (e) {
  var b = e.target;
  if (!(b.classList && b.classList.contains('ap')) || !ME || !can('add')) return;
  var a = DB.accounts.filter(function (x) {
    return x[0] == b.dataset.u;
  })[0];
  if (!a) return;
  a[4] = b.dataset.a;
  if (
    a[4] == 'Active' &&
    !DB.farmers.some(function (f) {
      return f[0] == a[1];
    })
  ) {
    var x = a[5] || {};
    DB.farmers.push([a[1], x.type || 'Farmer', x.brgy || BRG[0], 0, x.phone || '']);
  }
  log((a[4] == 'Active' ? 'Approved' : 'Rejected') + ' account request of ' + a[0]);
  toast('Account ' + a[4].toLowerCase());
  go('acc');
});
function accv() {
  return (
    '<div class="top"><h2>Account requests</h2></div><p class="role">Farmers and fisherfolk can apply online from the login page. Review each request, then approve or reject it. Approving also adds the person to Farmers & Fisherfolk.</p><div class="box tw"><table><thead><tr><th>Username</th><th>Name</th><th>Role</th><th>Barangay</th><th>Contact</th><th>Status</th><th></th></tr></thead><tbody>' +
    DB.accounts
      .map(function (a) {
        var x = a[5] || {};
        return (
          '<tr><td>' +
          esc(a[0]) +
          '</td><td>' +
          esc(a[1]) +
          '</td><td>' +
          a[2] +
          '</td><td>' +
          esc(x.brgy || '-') +
          '</td><td>' +
          esc(x.phone || '-') +
          '</td><td>' +
          a[4] +
          '</td><td>' +
          (a[4] == 'Pending'
            ? '<button class="p ap" data-u="' +
              esc(a[0]) +
              '" data-a="Active">Approve</button> <button class="ap" data-u="' +
              esc(a[0]) +
              '" data-a="Rejected">Reject</button>'
            : '') +
          '</td></tr>'
        );
      })
      .join('') +
    '</tbody></table></div>'
  );
}
function $(i) {
  return document.getElementById(i);
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
  });
}
function can(w) {
  return ME.role == 'Admin' || (ME.role == 'Encoder' && w != 'del' && w != 'backup');
}
function log(a) {
  LOG.unshift([new Date().toLocaleString(), ME ? ME.name : 'Public (not signed in)', a]);
  save();
}
function toast(m) {
  var t = $('toast');
  t.textContent = m;
  t.style.display = 'block';
  setTimeout(function () {
    t.style.display = 'none';
  }, 2200);
}
$('lb').onclick = function () {
  var u = $('u').value.trim().toLowerCase();
  $('lok').textContent = '';
  hash($('pw').value)
    .then(function (h) {
      var a = DB.accounts.filter(function (x) {
        return x[0] == u;
      })[0];
      if (!a || a[3] !== h) {
        $('lerr').textContent = 'Incorrect username or password. Check them and try again.';
        return;
      }
      if (a[4] == 'Pending') {
        $('lerr').textContent = 'Your registration is still waiting for approval by the office.';
        return;
      }
      if (a[4] == 'Rejected') {
        $('lerr').textContent =
          'Your registration was not approved. Please contact the Office of the Municipal Agriculturist.';
        return;
      }
      $('lerr').textContent = '';
      ME = { role: a[2], name: a[1] };
      $('login').style.display = 'none';
      $('app').style.display = 'block';
      log('Signed in');
      go('dash');
    })
    .catch(function () {
      $('lerr').textContent = 'This browser cannot check passwords here. Open the page over https.';
    });
};
$('pw').onkeydown = function (e) {
  if (e.key == 'Enter') $('lb').onclick();
};
function nav() {
  var items =
    ME.role == 'Farmer'
      ? [['dash', 'My portal']]
      : [['dash', 'Dashboard']].concat(
          K.map(function (k) {
            return [k, M[k].t + (k == 'requests' && pend() ? ' (' + pend() + ')' : '')];
          }),
          can('add') ? [['acc', 'Account requests' + (pacc() ? ' (' + pacc() + ')' : '')]] : [],
          [
            ['rep', 'Reports'],
            ['log', 'Activity log']
          ]
        );
  $('nav').innerHTML =
    '<b>AIMS Ocampo</b><small>' +
    ME.name +
    ' (' +
    ME.role +
    ')</small><small id="mode"></small>' +
    items
      .map(function (i) {
        return '<button data-p="' + i[0] + '" class="' + (i[0] == PG ? 'on' : '') + '">' + i[1] + '</button>';
      })
      .join('') +
    '<button data-p="out">Sign out</button>';
  [].forEach.call($('nav').querySelectorAll('button'), function (b) {
    b.onclick = function () {
      b.dataset.p == 'out' ? signout() : go(b.dataset.p);
    };
  });
}
function go(p) {
  PG = p;
  if (window.ED && ED.k != p) ED = null;
  nav();
  mode();
  var m = $('main');
  m.innerHTML =
    ME.role == 'Farmer'
      ? portal()
      : p == 'dash'
        ? dash()
        : p == 'rep'
          ? rep()
          : p == 'log'
            ? logv()
            : p == 'acc'
              ? accv()
              : mod(p);
  if (M[p]) wire(p);
  if (p == 'dash' && ME.role != 'Farmer') wireDash();
}
function sum(k, f, fn) {
  return DB[k].reduce(function (a, r) {
    return a + (fn ? fn(r) : Number(r[f]) || 0);
  }, 0);
}
function dash() {
  var ix = M.farmers.f.length;
  return (
    '<div class="hero"><div class="top" style="margin:0"><h2>Dashboard</h2><span class="role">Municipal overview, sample data</span></div></div><div class="kp"><div class="k"><b>' +
    DB.farmers.length +
    '</b><span>Registered farmers and fisherfolk</span></div><div class="k"><b>' +
    sum('crops', 3).toFixed(1) +
    '</b><span>Hectares planted</span></div><div class="k"><b>' +
    sum('livestock', 2) +
    '</b><span>Livestock and poultry (head)</span></div><div class="k"><b>' +
    sum('fisheries', 2) +
    '</b><span>Fish harvested (kg)</span></div><div class="k"><b>' +
    DB.inputs.length +
    '</b><span>Input releases</span></div><div class="k"><b>' +
    sum('training', 3) +
    '</b><span>Training attendees</span></div><div class="k"><b>' +
    pend() +
    '</b><span>Pending assistance requests</span></div></div>' +
    '<div class="box"><b>Quick actions</b><p class="role">Pick a module to add or review records.</p>' +
    K.map(function (k) {
      return '<button class="qa" data-p="' + k + '" style="margin:0 6px 6px 0">' + M[k].t + '</button>';
    }).join('') +
    '</div><div class="box"><b>Problem-to-solution check</b><ul><li>Lost or deleted files: records live in one place, with backup and restore (Reports page).</li><li>Scattered Excel and email: every module reads from the same records.</li><li>Password-only security: role-based access plus an activity log.</li><li>Slow reports: summaries update as soon as a record is saved.</li></ul></div>'
  );
}
function wireDash() {
  [].forEach.call(document.querySelectorAll('.qa'), function (b) {
    b.onclick = function () {
      go(b.dataset.p);
    };
  });
}
function mod(k) {
  var c = M[k],
    q = window.Q || '',
    ed = window.ED && ED.k == k ? DB[k][ED.i] : null;
  var h =
    '<div class="top"><h2>' +
    c.t +
    '</h2><input id="q" placeholder="Search records" style="max-width:240px" aria-label="Search records" value="' +
    esc(q) +
    '"></div>';
  if (can('add'))
    h +=
      '<div class="box"><b>' +
      (ed ? 'Edit record' : 'Add record') +
      '</b><div class="fg">' +
      c.f
        .map(function (f, i) {
          var inp = Array.isArray(f[2])
            ? '<select id="f' +
              i +
              '">' +
              f[2]
                .map(function (o) {
                  return '<option' + (ed && ed[i] == o ? ' selected' : '') + '>' + o + '</option>';
                })
                .join('') +
              '</select>'
            : '<input id="f' +
              i +
              '" type="' +
              (f[2] || 'text') +
              '"' +
              (f[2] == 'number' ? ' min="0" step="any"' : '') +
              (ed ? ' value="' + esc(ed[i]) + '"' : '') +
              '>';
          return '<div><label for="f' + i + '">' + f[1] + '</label>' + inp + '</div>';
        })
        .join('') +
      '</div><div class="err" id="ferr" role="alert"></div><button class="p" id="add">' +
      (ed ? 'Update record' : 'Save record') +
      '</button>' +
      (ed ? ' <button id="cx">Cancel</button>' : '') +
      '</div>';
  else h += '<p class="role">Your Viewer role can read records but not change them.</p>';
  var rows = DB[k]
    .map(function (r, i) {
      return { r: r, i: i };
    })
    .filter(function (o) {
      return o.r.join(' ').toLowerCase().indexOf(q.toLowerCase()) > -1;
    });
  h +=
    '<div class="box tw"><table><thead><tr>' +
    c.f
      .map(function (f) {
        return '<th>' + f[1] + '</th>';
      })
      .join('') +
    '<th></th></tr></thead><tbody>' +
    (rows.length
      ? rows
          .map(function (o) {
            return (
              '<tr>' +
              o.r
                .map(function (v, ci) {
                  return k == 'requests' && ci == 3 && can('add')
                    ? '<td><select class="st" data-i="' +
                        o.i +
                        '" aria-label="Request status">' +
                        M.requests.f[3][2]
                          .map(function (x) {
                            return '<option' + (x == v ? ' selected' : '') + '>' + x + '</option>';
                          })
                          .join('') +
                        '</select></td>'
                    : '<td>' + esc(v) + '</td>';
                })
                .join('') +
              '<td>' +
              (can('add') ? '<button class="ed" data-i="' + o.i + '">Edit</button> ' : '') +
              (can('del') ? '<button class="d" data-i="' + o.i + '">Delete</button>' : '') +
              '</td></tr>'
            );
          })
          .join('')
      : '<tr><td colspan="9">No records match. Clear the search or add a new record.</td></tr>') +
    '</tbody></table></div>';
  return h;
}
function wire(k) {
  var c = M[k];
  [].forEach.call(document.querySelectorAll('button.ed'), function (b) {
    b.onclick = function () {
      ED = { k: k, i: +b.dataset.i };
      go(k);
      window.scrollTo(0, 0);
    };
  });
  if ($('cx'))
    $('cx').onclick = function () {
      ED = null;
      go(k);
    };
  [].forEach.call(document.querySelectorAll('select.st'), function (s) {
    s.onchange = function () {
      DB.requests[s.dataset.i][3] = s.value;
      log('Updated request status to ' + s.value);
      toast('Status updated');
      go('requests');
    };
  });
  $('q').oninput = function () {
    window.Q = this.value;
    go(k);
    var q = $('q');
    q.focus();
    q.setSelectionRange(q.value.length, q.value.length);
  };
  if ($('add'))
    $('add').onclick = function () {
      var row = [],
        bad = 0;
      c.f.forEach(function (f, i) {
        var v = $('f' + i).value.trim();
        if (!v) bad = f[1];
        row.push(f[2] == 'number' ? Number(v) : v);
      });
      if (bad) {
        $('ferr').textContent = bad + ' is required. Fill in every field before saving.';
        return;
      }
      if (window.ED && ED.k == k) {
        DB[k][ED.i] = row;
        ED = null;
        log('Edited record in ' + c.t);
        toast('Record updated');
      } else {
        DB[k].push(row);
        log('Added record in ' + c.t);
        toast('Record saved');
      }
      go(k);
    };
  [].forEach.call(document.querySelectorAll('button.d'), function (b) {
    b.onclick = function () {
      if (b.dataset.c != '1') {
        b.dataset.c = '1';
        b.textContent = 'Confirm delete';
        return;
      }
      DB[k].splice(b.dataset.i, 1);
      log('Deleted record in ' + c.t);
      toast('Record deleted');
      go(k);
    };
  });
}
function mine(k) {
  return DB[k].filter(function (r) {
    return r[0] == ME.name;
  });
}
function tbl(h, rows, idx) {
  return (
    '<div class="tw"><table><thead><tr>' +
    h
      .map(function (x) {
        return '<th>' + x + '</th>';
      })
      .join('') +
    '</tr></thead><tbody>' +
    (rows.length
      ? rows
          .map(function (r) {
            return (
              '<tr>' +
              idx
                .map(function (i) {
                  return '<td>' + esc(r[i]) + '</td>';
                })
                .join('') +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="9">Nothing recorded yet.</td></tr>') +
    '</tbody></table></div>'
  );
}
function portal() {
  var p = mine('farmers')[0] || [ME.name, 'Farmer', '-', 0, '-'],
    c = mine('crops'),
    l = mine('livestock'),
    n = mine('inputs'),
    q = mine('requests');
  return (
    '<div class="top"><h2>Magandang araw, ' +
    esc(ME.name) +
    '</h2><span class="role">Farmer portal. You can see only your own records.</span></div><div class="kp"><div class="k"><b>' +
    p[3] +
    '</b><span>Registered farm area (ha)</span></div><div class="k"><b>' +
    c.length +
    '</b><span>Crop records</span></div><div class="k"><b>' +
    n.length +
    '</b><span>Inputs received</span></div><div class="k"><b>' +
    q.length +
    '</b><span>My requests</span></div></div>' +
    '<div class="box"><b>My profile</b><p>' +
    esc(p[1]) +
    ' in ' +
    esc(p[2]) +
    ', contact ' +
    esc(p[4]) +
    '. To correct any detail, send a request below.</p></div>' +
    '<div class="box"><b>My crops</b>' +
    tbl(['Crop', 'Barangay', 'Area (ha)', 'Yield (MT)', 'Season'], c, [1, 2, 3, 4, 5]) +
    '</div>' +
    '<div class="box"><b>My livestock</b>' +
    tbl(['Animal', 'Head count', 'Health status'], l, [1, 2, 3]) +
    '</div>' +
    '<div class="box"><b>Inputs I received</b>' +
    tbl(['Item', 'Quantity', 'Date released'], n, [1, 2, 4]) +
    '</div>' +
    '<div class="box"><b>Upcoming and past trainings</b>' +
    tbl(['Training', 'Date', 'Venue'], DB.training, [0, 1, 2]) +
    '</div>' +
    '<div class="box"><b>Ask the office for help</b><div class="fg"><div><label for="rt">Request type</label><select id="rt">' +
    M.requests.f[1][2]
      .map(function (o) {
        return '<option>' + o + '</option>';
      })
      .join('') +
    '</select></div><div><label for="rd">Details</label><input id="rd" placeholder="What do you need?"></div></div><div class="err" id="rerr" role="alert"></div><button class="p" id="rq">Send request</button><h3 style="margin:18px 0 6px;font-size:15px">My requests</h3>' +
    tbl(['Type', 'Details', 'Status'], q, [1, 2, 3]) +
    '</div>'
  );
}
document.addEventListener('click', function (e) {
  if (e.target.id != 'rq') return;
  var d = $('rd').value.trim();
  if (!d) {
    $('rerr').textContent = 'Details are required. Describe what you need before sending.';
    return;
  }
  DB.requests.push([ME.name, $('rt').value, d, 'Pending']);
  log('Farmer submitted a request');
  toast('Request sent to the office');
  go('dash');
});
function grp(k, bi, vi) {
  var o = {};
  DB[k].forEach(function (r) {
    o[r[bi]] = (o[r[bi]] || 0) + Number(r[vi]);
  });
  return o;
}
function bars(o, cl) {
  var mx = Math.max.apply(null, Object.values(o).concat([1]));
  return (
    Object.keys(o)
      .map(function (n) {
        return (
          '<div class="bar ' +
          cl +
          '"><span>' +
          n +
          '</span><i style="width:' +
          (o[n] / mx) * 60 +
          '%"></i><b>' +
          Math.round(o[n] * 10) / 10 +
          '</b></div>'
        );
      })
      .join('') || '<p class="role">No data yet.</p>'
  );
}
function rep() {
  var h =
    '<div class="top"><h2>Reports and summaries</h2></div><div class="box"><b>Area planted by crop (hectares)</b>' +
    bars(grp('crops', 1, 3), '') +
    '</div><div class="box"><b>Rice and corn yield by barangay (metric tons)</b>' +
    bars(grp('crops', 2, 4), '') +
    '</div><div class="box"><b>Fish harvest by barangay (kg)</b>' +
    bars(grp('fisheries', 3, 2), 'r') +
    '</div><div class="box"><b>Livestock and poultry by animal (head)</b>' +
    bars(grp('livestock', 1, 2), '') +
    '</div><div class="box"><b>Inputs released by item (units)</b>' +
    bars(grp('inputs', 1, 2), 'r') +
    '</div>';
  h +=
    '<div class="box"><b>Backup and restore</b><p class="role">' +
    (BK ? 'Last backup: ' + BK.t : 'No backup yet.') +
    '</p>';
  if (can('backup'))
    h +=
      '<button class="p" id="bk">Back up now</button> <button id="rs">Restore last backup</button> <button id="rdd">Reset demo data</button>';
  else h += '<p class="role">Only the Admin can back up or restore data.</p>';
  return h + '</div>';
}
document.addEventListener('click', function (e) {
  if (e.target.id == 'bk') {
    BK = { t: new Date().toLocaleString(), d: JSON.stringify(DB) };
    log('Backup created');
    toast('Backup created');
    go('rep');
  }
  if (e.target.id == 'rs') {
    if (!BK) {
      toast('No backup to restore');
      return;
    }
    DB = JSON.parse(BK.d);
    log('Data restored from backup');
    toast('Data restored');
    go('rep');
  }
});
function logv() {
  return (
    '<div class="top"><h2>Activity log</h2></div><p class="role">Every sign-in, change, and backup is recorded for accountability.</p><div class="box tw"><table><thead><tr><th>Time</th><th>User</th><th>Action</th></tr></thead><tbody>' +
    LOG.map(function (l) {
      return '<tr><td>' + l[0] + '</td><td>' + l[1] + '</td><td>' + l[2] + '</td></tr>';
    }).join('') +
    '</tbody></table></div>'
  );
}
var ADD = null,
  PGQ = '';
var HELP = {
  farmers: 'Everyone registered with the office.',
  crops: 'What is planted and harvested, by farmer and barangay.',
  livestock: 'Animals and poultry raised by farmers.',
  fisheries: 'Catch and harvest records of fisherfolk.',
  inputs: 'Seeds, fertilizer and other items given out by the office.',
  training: 'Seminars and trainings held for farmers and fisherfolk.',
  requests: 'Help asked for by farmers. Change the status as you work on each one.'
};
var ADDL = {
  farmers: 'Add farmer or fisherfolk',
  crops: 'Add crop record',
  livestock: 'Add livestock or poultry',
  fisheries: 'Add fisheries record',
  inputs: 'Record an item given out',
  training: 'Add a training',
  requests: 'Add a request'
};
var ICON = {
  dash: '\uD83C\uDFE0',
  farmers: '\uD83D\uDC68\u200D\uD83C\uDF3E',
  crops: '\uD83C\uDF3E',
  livestock: '\uD83D\uDC04',
  fisheries: '\uD83D\uDC1F',
  inputs: '\uD83D\uDCE6',
  training: '\uD83C\uDF93',
  requests: '\uD83D\uDE4B',
  acc: '\u2705',
  rep: '\uD83D\uDCCA',
  log: '\uD83D\uDD58'
};
var PILL = {
  Pending: 'wa',
  Approved: 'in',
  Completed: 'ok',
  Active: 'ok',
  Rejected: 'er',
  Healthy: 'ok',
  Vaccinated: 'in',
  'Under treatment': 'wa'
};
function cell(v) {
  return PILL[v] ? '<span class="pl ' + PILL[v] + '">' + v + '</span>' : esc(v);
}
function topbar() {
  var r = {
    Admin: 'Administrator (OIC)',
    Encoder: 'Data Encoder',
    Viewer: 'Viewer (read only)',
    Farmer: 'Farmer / Fisherfolk'
  };
  return (
    '<header class="tb"><div class="who"><span class="av">' +
    esc(ME.name.charAt(0)) +
    '</span><div><b>' +
    esc(ME.name) +
    '</b><small>' +
    r[ME.role] +
    '</small></div></div><button id="so">Sign out</button></header>'
  );
}
function nav() {
  var f = ME.role == 'Farmer',
    it = function (p, l, b) {
      return (
        '<button data-p="' +
        p +
        '" class="' +
        (p == PG ? 'on' : '') +
        '"><span class="ic">' +
        ICON[p] +
        '</span>' +
        l +
        (b ? '<span class="bd">' + b + '</span>' : '') +
        '</button>'
      );
    },
    h =
      '<div class="br"><span class="lgo">\uD83C\uDF31</span><div><b>AIMS Ocampo</b><small>Municipal Agriculturist</small></div></div>';
  if (f)
    h += it('dash', 'My Portal') + '<button data-p="help"><span class="ic">\uD83D\uDE4B</span>Ask for Help</button>';
  else
    h +=
      it('dash', 'Home') +
      '<div class="sec">Records</div>' +
      ['farmers', 'crops', 'livestock', 'fisheries', 'inputs', 'training']
        .map(function (k) {
          return it(k, M[k].t);
        })
        .join('') +
      '<div class="sec">Office</div>' +
      it('requests', 'Help Requests', pend()) +
      (can('add') ? it('acc', 'Account Requests', pacc()) : '') +
      '<div class="sec">Reports</div>' +
      it('rep', 'Reports & Backup') +
      it('log', 'Activity Log');
  $('nav').innerHTML = h + '<div class="sp"></div>';
  [].forEach.call($('nav').querySelectorAll('button'), function (b) {
    b.onclick = function () {
      var p = b.dataset.p;
      if (p == 'help') {
        go('dash');
        var e = $('hp');
        if (e) e.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      go(p);
      window.scrollTo(0, 0);
    };
  });
}
function go(p) {
  PG = p;
  if (window.ED && ED.k != p) ED = null;
  if (ADD && ADD != p) ADD = null;
  if (PGQ != p) {
    window.Q = '';
    PGQ = p;
  }
  nav();
  mode();
  var f = ME.role == 'Farmer';
  $('main').innerHTML =
    topbar() +
    '<div class="pg">' +
    (f ? portal() : p == 'dash' ? dash() : p == 'rep' ? rep() : p == 'log' ? logv() : p == 'acc' ? accv() : mod(p)) +
    '</div>';
  if (!f && M[p]) wire(p);
  if (!f && p == 'dash') wireDash();
  $('so').onclick = signout;
}
function kcard(n, l, i) {
  return '<div class="k"><span class="ki">' + i + '</span><b>' + n + '</b><span>' + l + '</span></div>';
}
function dash() {
  var pn = pend(),
    t = function (p, i, l, d, a) {
      return (
        '<button class="tile" data-p="' +
        p +
        '"' +
        (a ? ' data-add="1"' : '') +
        '><span class="ti">' +
        i +
        '</span><b>' +
        l +
        '</b><small>' +
        d +
        '</small></button>'
      );
    },
    tiles = can('add')
      ? t('farmers', '\uD83D\uDC68\u200D\uD83C\uDF3E', 'Register a farmer', 'Add a farmer or fisherfolk', 1) +
        t('crops', '\uD83C\uDF3E', 'Record crops', 'Planted area and harvest', 1) +
        t('inputs', '\uD83D\uDCE6', 'Record items given out', 'Seeds, fertilizer and more', 1) +
        t('requests', '\uD83D\uDE4B', 'Help requests', 'See what farmers asked for') +
        t('rep', '\uD83D\uDCCA', 'See reports', 'Charts and summaries')
      : t('rep', '\uD83D\uDCCA', 'See reports', 'Charts and summaries') +
        t('farmers', '\uD83D\uDC68\u200D\uD83C\uDF3E', 'Browse records', 'Look up farmers and their records') +
        t('requests', '\uD83D\uDE4B', 'Help requests', 'See what farmers asked for');
  return (
    '<div class="hero"><h2>Magandang araw, ' +
    esc(ME.name) +
    '!</h2><p>Here is what is happening at the Office of the Municipal Agriculturist.</p></div>' +
    (can('add') && pn
      ? '<div class="alert"><b>' +
        pn +
        ' help request' +
        (pn > 1 ? 's are' : ' is') +
        ' waiting.</b><button class="p" data-p="requests" id="rv">Review now</button></div>'
      : '') +
    '<div class="kp">' +
    kcard(DB.farmers.length, 'Farmers and fisherfolk', '\uD83D\uDC68\u200D\uD83C\uDF3E') +
    kcard(sum('crops', 3).toFixed(1), 'Hectares planted', '\uD83C\uDF3E') +
    kcard(sum('livestock', 2), 'Livestock and poultry (head)', '\uD83D\uDC04') +
    kcard(sum('fisheries', 2), 'Fish harvested (kg)', '\uD83D\uDC1F') +
    kcard(DB.inputs.length, 'Items given out', '\uD83D\uDCE6') +
    kcard(pn, 'Pending help requests', '\uD83D\uDE4B') +
    '</div><h3 class="sh">What would you like to do?</h3><div class="tiles">' +
    tiles +
    '</div>'
  );
}
function wireDash() {
  [].forEach.call(document.querySelectorAll('.tile,#rv'), function (b) {
    b.onclick = function () {
      var p = b.dataset.p;
      if (b.dataset.add) ADD = p;
      go(p);
      window.scrollTo(0, 0);
    };
  });
}
function mod(k) {
  var c = M[k],
    q = window.Q || '',
    ed = window.ED && ED.k == k ? DB[k][ED.i] : null,
    open = ed || ADD == k,
    h =
      '<div class="ph"><div><h2>' +
      c.t +
      '</h2><p class="hp">' +
      HELP[k] +
      '</p></div>' +
      (can('add') && !open ? '<button class="p big" id="addb">+ ' + ADDL[k] + '</button>' : '') +
      '</div>';
  if (!can('add'))
    h += '<div class="note">You can look at these records, but only the office staff can add or change them.</div>';
  if (can('add') && open)
    h +=
      '<div class="box"><h3 class="sh" style="margin-top:0">' +
      (ed ? 'Change this record' : ADDL[k]) +
      '</h3><p class="hp">Please fill in every box.</p><div class="fg">' +
      c.f
        .map(function (f, i) {
          var inp = Array.isArray(f[2])
            ? '<select id="f' +
              i +
              '">' +
              f[2]
                .map(function (o) {
                  return '<option' + (ed && ed[i] == o ? ' selected' : '') + '>' + o + '</option>';
                })
                .join('') +
              '</select>'
            : '<input id="f' +
              i +
              '" type="' +
              (f[2] || 'text') +
              '"' +
              (f[2] == 'number' ? ' min="0" step="any"' : '') +
              (ed ? ' value="' + esc(ed[i]) + '"' : '') +
              '>';
          return '<div><label for="f' + i + '">' + f[1] + '</label>' + inp + '</div>';
        })
        .join('') +
      '</div><div class="err" id="ferr" role="alert"></div><button class="p big" id="add">' +
      (ed ? 'Save changes' : 'Save record') +
      '</button> <button class="big" id="cx">Cancel</button></div>';
  var rows = DB[k]
    .map(function (r, i) {
      return { r: r, i: i };
    })
    .filter(function (o) {
      return o.r.join(' ').toLowerCase().indexOf(q.toLowerCase()) > -1;
    });
  return (
    h +
    '<div class="box"><div class="sr"><input id="q" placeholder="Search by name, barangay, or anything" aria-label="Search records" value="' +
    esc(q) +
    '"><span class="hp">Showing ' +
    rows.length +
    ' of ' +
    DB[k].length +
    ' records</span></div><div class="tw"><table><thead><tr>' +
    c.f
      .map(function (f) {
        return '<th>' + f[1] + '</th>';
      })
      .join('') +
    '<th></th></tr></thead><tbody>' +
    (rows.length
      ? rows
          .map(function (o) {
            return (
              '<tr>' +
              o.r
                .map(function (v, ci) {
                  return k == 'requests' && ci == 3 && can('add')
                    ? '<td><select class="st" data-i="' +
                        o.i +
                        '" aria-label="Request status">' +
                        M.requests.f[3][2]
                          .map(function (x) {
                            return '<option' + (x == v ? ' selected' : '') + '>' + x + '</option>';
                          })
                          .join('') +
                        '</select></td>'
                    : '<td>' + cell(v) + '</td>';
                })
                .join('') +
              '<td>' +
              (can('add') ? '<button class="ed" data-i="' + o.i + '">Edit</button>' : '') +
              (can('del') ? '<button class="d" data-i="' + o.i + '">Delete</button>' : '') +
              '</td></tr>'
            );
          })
          .join('')
      : '<tr><td colspan="9" class="emp">No records found. Try a different search' +
        (can('add') ? ' or add a new record' : '') +
        '.</td></tr>') +
    '</tbody></table></div></div>'
  );
}
function wire(k) {
  var c = M[k];
  if ($('addb'))
    $('addb').onclick = function () {
      ADD = k;
      ED = null;
      go(k);
      var f = $('f0');
      if (f) f.focus();
    };
  [].forEach.call(document.querySelectorAll('select.st'), function (s) {
    s.onchange = function () {
      DB.requests[s.dataset.i][3] = s.value;
      log('Updated request status to ' + s.value);
      toast('Status updated');
      go('requests');
    };
  });
  [].forEach.call(document.querySelectorAll('button.ed'), function (b) {
    b.onclick = function () {
      ED = { k: k, i: +b.dataset.i };
      ADD = null;
      go(k);
      window.scrollTo(0, 0);
    };
  });
  if ($('cx'))
    $('cx').onclick = function () {
      ED = null;
      ADD = null;
      go(k);
    };
  if ($('q'))
    $('q').oninput = function () {
      window.Q = this.value;
      go(k);
      var q = $('q');
      q.focus();
      q.setSelectionRange(q.value.length, q.value.length);
    };
  if ($('add'))
    $('add').onclick = function () {
      var row = [],
        bad = 0;
      c.f.forEach(function (f, i) {
        var v = $('f' + i).value.trim();
        if (!v && !bad) bad = f[1];
        row.push(f[2] == 'number' ? Number(v) : v);
      });
      if (bad) {
        $('ferr').textContent = 'Please fill in ' + bad + ' before saving.';
        return;
      }
      if (window.ED && ED.k == k) {
        DB[k][ED.i] = row;
        ED = null;
        log('Edited record in ' + c.t);
        toast('Record updated');
      } else {
        DB[k].push(row);
        log('Added record in ' + c.t);
        toast('Record saved');
      }
      ADD = null;
      go(k);
    };
  [].forEach.call(document.querySelectorAll('button.d'), function (b) {
    b.onclick = function () {
      if (b.dataset.c != '1') {
        b.dataset.c = '1';
        b.textContent = 'Click again to delete';
        return;
      }
      DB[k].splice(b.dataset.i, 1);
      log('Deleted record in ' + c.t);
      toast('Record deleted');
      go(k);
    };
  });
}
function tbl(h, rows, idx) {
  return (
    '<div class="tw"><table><thead><tr>' +
    h
      .map(function (x) {
        return '<th>' + x + '</th>';
      })
      .join('') +
    '</tr></thead><tbody>' +
    (rows.length
      ? rows
          .map(function (r) {
            return (
              '<tr>' +
              idx
                .map(function (i) {
                  return '<td>' + cell(r[i]) + '</td>';
                })
                .join('') +
              '</tr>'
            );
          })
          .join('')
      : '<tr><td colspan="9" class="emp">Nothing here yet.</td></tr>') +
    '</tbody></table></div>'
  );
}
function portal() {
  var p = mine('farmers')[0] || [ME.name, 'Farmer', '-', 0, '-'],
    c = mine('crops'),
    l = mine('livestock'),
    n = mine('inputs'),
    q = mine('requests'),
    fn = ME.name.split(' ')[0],
    bx = function (t, b) {
      return '<div class="box"><h3 class="sh" style="margin-top:0">' + t + '</h3>' + b + '</div>';
    };
  return (
    '<div class="hero"><h2>Magandang araw, ' +
    esc(fn) +
    '!</h2><p>This is your own page. You can only see your own records here.</p></div><div class="kp">' +
    kcard(p[3], 'Hectares of farmland', '\uD83C\uDF3E') +
    kcard(c.length, 'Crop records', '\uD83C\uDF31') +
    kcard(n.length, 'Items you received', '\uD83D\uDCE6') +
    kcard(q.length, 'Your help requests', '\uD83D\uDE4B') +
    '</div>' +
    '<div class="box" id="hp"><h3 class="sh" style="margin-top:0">Need help from the office?</h3><p class="hp">Choose what you need, write a short note, then press Send. The office will see it right away.</p><div class="fg"><div><label for="rt">What do you need?</label><select id="rt">' +
    M.requests.f[1][2]
      .map(function (o) {
        return '<option>' + o + '</option>';
      })
      .join('') +
    '</select></div><div><label for="rd">Tell us more</label><input id="rd" placeholder="Example: I need 2 sacks of fertilizer"></div></div><div class="err" id="rerr" role="alert"></div><button class="p big" id="rq">Send request</button></div>' +
    bx('My requests', tbl(['What I asked for', 'Details', 'Status'], q, [1, 2, 3])) +
    bx('My crops', tbl(['Crop', 'Barangay', 'Area (ha)', 'Harvest (MT)', 'Season'], c, [1, 2, 3, 4, 5])) +
    bx('My livestock and poultry', tbl(['Animal', 'How many', 'Health'], l, [1, 2, 3])) +
    bx('Items I received from the office', tbl(['Item', 'Quantity', 'Date'], n, [1, 2, 4])) +
    bx('Trainings', tbl(['Training', 'Date', 'Where'], DB.training, [0, 1, 2])) +
    bx(
      'About me',
      '<p>' +
        esc(p[0]) +
        ' \u00B7 ' +
        esc(p[1]) +
        ' \u00B7 ' +
        esc(p[2]) +
        ' \u00B7 ' +
        esc(p[4]) +
        '</p><p class="hp">If any detail is wrong, send a help request above and the office will correct it.</p>'
    )
  );
}
function rep() {
  var cd = function (t, d, o, cl) {
    return '<div class="box"><b>' + t + '</b><p class="hp">' + d + '</p>' + bars(o, cl) + '</div>';
  };
  return (
    '<div class="ph"><div><h2>Reports and Backup</h2><p class="hp">These charts update by themselves whenever a record is saved.</p></div></div><div class="g2">' +
    cd('Area planted by crop', 'In hectares', grp('crops', 1, 3), '') +
    cd('Harvest by barangay', 'In metric tons', grp('crops', 2, 4), '') +
    cd('Fish harvest by barangay', 'In kilograms', grp('fisheries', 3, 2), 'r') +
    cd('Livestock and poultry by animal', 'Number of head', grp('livestock', 1, 2), '') +
    cd('Items given out', 'Total quantity per item', grp('inputs', 1, 2), 'r') +
    '</div><div class="box"><b>Backup and restore</b><p class="hp">A backup is a saved copy of all records. If something is deleted by mistake, restore the copy.</p><p>' +
    (BK ? 'Last backup: ' + BK.t : 'No backup yet.') +
    '</p>' +
    (can('backup')
      ? '<button class="p big" id="bk">Back up now</button> <button class="big" id="rs">Restore last backup</button> <button class="big" id="rdd">Reset sample data</button>'
      : '<p class="hp">Only the Administrator can back up or restore.</p>') +
    '</div>'
  );
}
function logv() {
  return (
    '<div class="ph"><div><h2>Activity Log</h2><p class="hp">A list of who did what, so every change can be traced.</p></div></div><div class="box tw"><table><thead><tr><th>When</th><th>Who</th><th>What they did</th></tr></thead><tbody>' +
    LOG.map(function (l) {
      return '<tr><td>' + esc(l[0]) + '</td><td>' + esc(l[1]) + '</td><td>' + esc(l[2]) + '</td></tr>';
    }).join('') +
    '</tbody></table></div>'
  );
}
function accv() {
  return (
    '<div class="ph"><div><h2>Account Requests</h2><p class="hp">Farmers can apply online. Check the details, then approve or reject. Approving also adds them to Farmers & Fisherfolk.</p></div></div><div class="box tw"><table><thead><tr><th>Username</th><th>Name</th><th>Role</th><th>Barangay</th><th>Contact</th><th>Status</th><th></th></tr></thead><tbody>' +
    DB.accounts
      .map(function (a) {
        var x = a[5] || {};
        return (
          '<tr><td>' +
          esc(a[0]) +
          '</td><td>' +
          esc(a[1]) +
          '</td><td>' +
          a[2] +
          '</td><td>' +
          esc(x.brgy || '-') +
          '</td><td>' +
          esc(x.phone || '-') +
          '</td><td>' +
          cell(a[4]) +
          '</td><td>' +
          (a[4] == 'Pending'
            ? '<button class="p ap" data-u="' +
              esc(a[0]) +
              '" data-a="Active">Approve</button> <button class="ap" data-u="' +
              esc(a[0]) +
              '" data-a="Rejected">Reject</button>'
            : '') +
          '</td></tr>'
        );
      })
      .join('') +
    '</tbody></table></div>'
  );
}
