window.render = function (page) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#5a6a8a'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(W, 470); ctx.moveTo(0, 1000); ctx.lineTo(W, 1000); ctx.stroke();
  const t = 1.3;
  if (page === 0) {
    const ps = ['idle', 'guard', 'punch', 'kick', 'kickUp', 'block', 'hurt', 'sign', 'holdOrb', 'dash'];
    ps.forEach((p, i) => { fighter('naruto', 100 + i * 190, 0, 1.0, p, t, { ground: 470 }); txt(p, 100 + i * 190, 500, { size: 24 }); });
    const ps2 = ['raise', 'throw', 'thumbs', 'crouch', 'meditate', 'heel', 'orbRun', 'tease'];
    ps2.forEach((p, i) => { fighter('naruto', 100 + i * 230, 0, 1.0, p, t, { ground: 1000, mode: i % 2 ? 'kcm' : 'sage', expr: 'shout' }); txt(p, 100 + i * 230, 1030, { size: 24 }); });
  } else if (page === 1) {
    const ps = ['idle', 'guard', 'jojo', 'point', 'cross', 'block', 'hurt', 'spread', 'leap', 'lift'];
    ps.forEach((p, i) => { fighter('dio', 100 + i * 190, 0, 1.0, p, t, { ground: 470, face: i % 2 ? -1 : 1 }); txt(p, 100 + i * 190, 500, { size: 24 }); });
    const ps2 = ['fly', 'pound', 'kick', 'punch'];
    ps2.forEach((p, i) => { fighter('dio', 120 + i * 230, 0, 1.0, p, t, { ground: 1000, expr: 'shout' }); txt(p, 120 + i * 230, 1030, { size: 24 }); });
    theWorld(1350, 900, 1.3, t, { arms: [[.5, 2.3], [1.4, 1.6]] });
    fighter('dio', 1250, 0, 1.4, 'jojo', t, { ground: 1000 });
  } else if (page === 2) {
    narutoBust(330, 420, 1.5, t, { expr: 'grin', thumb: 1 });
    narutoBust(960, 420, 1.5, t, { expr: 'shout', mode: 'sage' });
    narutoBust(1590, 420, 1.5, t, { expr: 'smirk', mode: 'kcm' });
  } else if (page === 3) {
    dioBust(330, 420, 1.5, t, { expr: 'smug', hand: 1 });
    dioBust(960, 420, 1.5, t, { expr: 'menace', glowEyes: true });
    dioBust(1590, 420, 1.5, t, { expr: 'shock' });
  } else if (page === 4) {
    dioBust(330, 420, 1.5, t, { expr: 'angry' });
    dioBust(960, 420, 1.5, t, { expr: 'shout' });
    narutoBust(1590, 420, 1.5, t, { expr: 'tease', wink: true });
  } else if (page === 5) {
    kuramaFace(500, 450, .9, t, {});
    roadRoller(1300, 450, 1.2, t, {});
    knife(1100, 700, -.3, 1.5, 1); logProp(1500, 1000, 1.2, t, { knives: [[-20, -150, .2], [10, -90, -.3]] });
    rasengan(300, 900, 90, t); rasenShuriken(700, 850, 180, t);
    waterTower(1800, 1000, .9);
  }
};
