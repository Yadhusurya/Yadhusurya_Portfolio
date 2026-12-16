import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  EXPERIENCE_AND_WORKSHOPS,
  PROJECTS,
} from '../data/resumeData';
import {
  INTRO_TOTAL_DURATION_MS,
  assignParticleTone,
  buildContactMailtoUrl,
  buildContactPayload,
  buildGmailComposeUrl,
  computeCylinderToGridTransform,
  computeFitCardHeight,
  computeIntroMorphSlots,
  computeIntroTimeline,
  computeIntroUnfoldState,
  computeScrollTrackProgress,
  filterCertifications,
  filterProjects,
  generateIntroParticles,
  normalizeAngleDeg,
  paginateProjects,
  parseContactDeliveryResponse,
  projectParticle,
  samplePortraitParticlesFromRgba,
  stepWarpParticle,
  validateCertificateMappings,
  validateContactForm,
  type WarpParticle,
} from './portfolioLogic';

test('filterProjects and paginateProjects return 5 preview projects initially and all 8 when expanded', () => {
  const all = filterProjects(PROJECTS, 'all');
  assert.equal(all.length, 8);
  assert.equal(filterProjects(PROJECTS, 'ai-systems').length, 3);
  assert.equal(filterProjects(PROJECTS, 'analytics').length, 3);
  assert.equal(filterProjects(PROJECTS, 'robotics').length, 2);

  const byId = new Map(all.map((p) => [p.id, p]));
  assert.equal(byId.get('slicktrace-2')?.repoUrl, 'https://github.com/vishnu7443/traceeX');
  assert.equal(
    byId.get('vector-assurance')?.repoUrl,
    'https://github.com/vishnu7443/vector_enhance'
  );
  assert.equal(byId.get('ksp-copsight')?.repoUrl, 'https://github.com/vishnu7443/copSight');
  assert.equal(
    byId.get('global-superstore')?.repoUrl,
    'https://github.com/Yadhusurya/Global-Superstore-Dashboard_Power-BI'
  );
  assert.equal(
    byId.get('ecommerce-executive')?.repoUrl,
    'https://github.com/Yadhusurya/E-commerce-Analysis_Hackathon_Report'
  );

  const previewAll = paginateProjects(PROJECTS, 'all', false, 5);
  assert.equal(previewAll.items.length, 5);
  assert.equal(previewAll.totalMatching, 8);
  assert.equal(previewAll.hasMore, true);

  const expandedAll = paginateProjects(PROJECTS, 'all', true, 5);
  assert.equal(expandedAll.items.length, 8);
  assert.equal(expandedAll.hasMore, false);

  const aiOnly = paginateProjects(PROJECTS, 'ai-systems', false, 5);
  assert.equal(aiOnly.items.length, 3);
  assert.equal(aiOnly.hasMore, false);
});

test('filterCertifications paginates and filters all 37 certifications accurately', () => {
  const initialAll = filterCertifications(CERTIFICATIONS, 'all', false, 6);
  assert.equal(initialAll.totalMatching, 37);
  assert.equal(initialAll.items.length, 6);
  assert.equal(initialAll.hasMore, true);

  const expandedAll = filterCertifications(CERTIFICATIONS, 'all', true, 6);
  assert.equal(expandedAll.items.length, 37);
  assert.equal(expandedAll.hasMore, false);

  const hackathons = filterCertifications(CERTIFICATIONS, 'hackathons', false, 6);
  assert.equal(hackathons.totalMatching, 9);
  assert.equal(hackathons.hasMore, true);

  const analytics = filterCertifications(CERTIFICATIONS, 'analytics', true, 6);
  assert.equal(analytics.totalMatching, 10);

  const engineering = filterCertifications(CERTIFICATIONS, 'engineering', true, 6);
  assert.equal(engineering.totalMatching, 18);
});

test('all certificate mappings are unique, type-accurate, and exist on disk under public/', () => {
  const { validCount, issues } = validateCertificateMappings(CERTIFICATIONS);
  assert.deepEqual(issues, []);
  assert.equal(validCount, 37);

  const byId = new Map(CERTIFICATIONS.map((c) => [c.id, c]));
  assert.equal(
    byId.get('karnataka-police-datathon')?.certificateUrl,
    '/assets/aistudio/Karnataka_State_Police_Datathon_895dc2e1.pdf'
  );
  assert.equal(
    byId.get('cisco-packet-tracer')?.certificateUrl,
    '/assets/aistudio/YADHUSURYA_R-2403713810421178_CISCO__1__2cfe5dbf.pdf'
  );
  assert.equal(
    byId.get('adobe-hack')?.certificateUrl,
    '/assets/aistudio/Adobe_hackathon_b472b6a7.pdf'
  );
  assert.equal(
    byId.get('biothon')?.certificateUrl,
    '/assets/aistudio/Biothon__Gujarat__2abcad32.jpg'
  );
  assert.equal(
    byId.get('da-hack')?.certificateUrl,
    '/assets/aistudio/Data-Analytics-Hackathon-GRD-2026-CKRGVYMS_f205d55c.pdf'
  );
  assert.equal(
    byId.get('srit-genai-workshop')?.certificateUrl,
    '/assets/aistudio/generative_Ai_tools_workshop_9344cf1b.pdf'
  );
  assert.equal(
    byId.get('nit-trichy-hackathon')?.certificateUrl,
    '/assets/aistudio/NITT_hackathon_f9725b96.pdf'
  );
  assert.equal(
    byId.get('ai-defense')?.certificateUrl,
    '/assets/aistudio/Settle_hackathon_2152fe61.pdf'
  );
  assert.equal(
    byId.get('nptel-iot')?.certificateUrl,
    '/assets/aistudio/NPTEL_java_foundation_e0a4d29c.pdf'
  );

  for (const cert of CERTIFICATIONS) {
    if (!cert.certificateUrl) continue;
    const diskPath = path.join(process.cwd(), 'public', cert.certificateUrl.slice(1));
    assert.ok(
      fs.existsSync(diskPath),
      `Missing certificate asset on disk for ${cert.id}: ${diskPath}`
    );
  }

  for (const exp of EXPERIENCE_AND_WORKSHOPS) {
    if (!exp.certificateUrl) continue;
    const diskPath = path.join(process.cwd(), 'public', exp.certificateUrl.slice(1));
    assert.ok(
      fs.existsSync(diskPath),
      `Missing experience certificate asset on disk for ${exp.id}: ${diskPath}`
    );
  }
});

test('validateContactForm rejects empty or invalid inputs and accepts complete messages', () => {
  const emptyResult = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Priya Nair',
    email: 'not-an-email',
    message: 'Interested in discussing a Data Analytics role.',
  });
  assert.equal(badEmail.isValid, false);
  assert.equal(badEmail.errors.name, undefined);
  assert.ok(badEmail.errors.email);

  const valid = validateContactForm({
    name: 'Priya Nair',
    email: 'priya@techcorp.com',
    message: 'Interested in discussing a Data Analytics role.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});

  const tooLong = validateContactForm({
    name: 'A'.repeat(130),
    email: 'priya@techcorp.com',
    message: 'B'.repeat(4100),
  });
  assert.equal(tooLong.isValid, false);
  assert.ok(tooLong.errors.name);
  assert.ok(tooLong.errors.message);
});

test('buildContactPayload, parseContactDeliveryResponse, and buildContactMailtoUrl handle email delivery safely', () => {
  const payload = buildContactPayload({
    name: 'Priya\r\nBcc:evil@example.com',
    email: ' priya@techcorp.com ',
    message: '  Let us discuss a Power BI internship opportunity.  ',
  });
  assert.equal(payload._replyto, 'priya@techcorp.com');
  assert.equal(payload._template, 'table');
  assert.equal(payload._captcha, 'false');
  assert.equal(payload._honey, '');
  assert.ok(!payload._subject.includes('\r') && !payload._subject.includes('\n'));
  assert.equal(
    payload.message,
    'Let us discuss a Power BI internship opportunity.'
  );

  assert.equal(
    parseContactDeliveryResponse(true, {
      success: 'true',
      message: 'The email was sent successfully',
    }).status,
    'sent'
  );
  assert.equal(
    parseContactDeliveryResponse(true, { ok: true }).status,
    'sent'
  );
  assert.equal(
    parseContactDeliveryResponse(true, {
      success: 'false',
      message:
        'This form needs Activation. We have sent you an email containing an Activate Form link.',
    }).status,
    'activation_pending'
  );
  assert.equal(
    parseContactDeliveryResponse(false, {
      success: 'false',
      message: 'Rate limit exceeded',
    }).status,
    'error'
  );
  assert.equal(parseContactDeliveryResponse(false, null).status, 'error');

  const mailto = buildContactMailtoUrl('yadhuofficial03@gmail.com', {
    name: 'Priya Nair',
    email: 'priya@techcorp.com',
    message: 'Hello Yadhusurya!',
  });
  assert.ok(mailto.startsWith('mailto:yadhuofficial03%40gmail.com?subject='));
  assert.ok(mailto.includes('Portfolio%20Inquiry%20from%20Priya%20Nair'));
  assert.ok(mailto.includes('Hello%20Yadhusurya!'));

  const gmailUrl = buildGmailComposeUrl('yadhuofficial03@gmail.com');
  assert.equal(
    gmailUrl,
    'https://mail.google.com/mail/?view=cm&fs=1&to=yadhuofficial03%40gmail.com'
  );

  const gmailWithDetails = buildGmailComposeUrl(' yadhuofficial03@gmail.com\r\n ', {
    subject: 'Data Analytics\nInternship',
    body: '  Hello Yadhusurya!  ',
  });
  assert.equal(
    gmailWithDetails,
    'https://mail.google.com/mail/?view=cm&fs=1&to=yadhuofficial03%40gmail.com&su=Data+Analytics+Internship&body=Hello+Yadhusurya%21'
  );
});

test('stepWarpParticle advances depth, recycles near-camera particles, and preserves tone', () => {
  const particle: WarpParticle = {
    x: 100,
    y: -50,
    z: 200,
    prevZ: 205,
    radius: 2,
    brightness: 0.9,
    isBokeh: false,
    tone: 'yellow',
  };

  const stepped = stepWarpParticle(particle, 12, 1000, 1600, 900);
  assert.equal(stepped.z, 188);
  assert.equal(stepped.prevZ, 200);
  assert.equal(stepped.tone, 'yellow');

  const recycled = stepWarpParticle(
    { ...particle, z: 10 },
    12,
    1000,
    1600,
    900,
    () => 0.5
  );
  assert.ok(recycled.z >= 780);
  assert.equal(recycled.prevZ, recycled.z);
  assert.equal(recycled.tone, 'yellow');
});

test('assignParticleTone mixes yellow sparks with crimson sparks and bokeh orbs', () => {
  const sparkTones = Array.from({ length: 100 }, (_, i) => assignParticleTone(i, false));
  const yellowCount = sparkTones.filter((t) => t === 'yellow').length;
  const crimsonCount = sparkTones.filter((t) => t === 'crimson').length;

  assert.equal(yellowCount, 30);
  assert.equal(crimsonCount, 60);

  const bokehTones = Array.from({ length: 24 }, (_, i) => assignParticleTone(i, true));
  assert.equal(bokehTones.filter((t) => t === 'yellow').length, 8);
  assert.equal(bokehTones.filter((t) => t === 'crimson').length, 16);
});

test('projectParticle projects coordinates symmetrically around viewport center', () => {
  const centerPoint = projectParticle(
    { x: 0, y: 0, z: 400, prevZ: 400, radius: 2, brightness: 1, isBokeh: false },
    1440,
    900,
    400
  );
  assert.equal(centerPoint.screenX, 720);
  assert.equal(centerPoint.screenY, 450);
  assert.equal(centerPoint.scale, 1);
});

test('computeCylinderToGridTransform orbits on a cylinder and unfolds into a flat 3x2 grid', () => {
  assert.equal(normalizeAngleDeg(200), -160);
  assert.equal(normalizeAngleDeg(-200), 160);

  const layout = {
    cols: 3,
    cardWidth: 420,
    cardHeight: 196,
    gapX: 24,
    gapY: 24,
    radius: 480,
  };

  // During cylinder orbit (progress 0.25), all 6 cards lie on the cylinder surface of radius 480
  for (let i = 0; i < 6; i++) {
    const state = computeCylinderToGridTransform(i, 6, 0.25, layout);
    const radialDist = Math.hypot(state.x, state.z + layout.radius);
    assert.ok(Math.abs(radialDist - layout.radius) < 0.01);
    assert.equal(state.unfoldProgress, 0);
  }

  // Advancing scroll within the cylinder phase rotates cards smoothly
  const tEarly = computeCylinderToGridTransform(0, 6, 0.1, layout);
  const tMid = computeCylinderToGridTransform(0, 6, 0.35, layout);
  assert.notEqual(tEarly.rotateY, tMid.rotateY);

  // At progress 1, all 6 cards settle cleanly flat into the 3x2 grid
  const settled = Array.from({ length: 6 }, (_, i) =>
    computeCylinderToGridTransform(i, 6, 1, layout)
  );
  for (const card of settled) {
    assert.equal(card.rotateY, 0);
    assert.equal(card.z, 0);
    assert.equal(card.scale, 1);
    assert.equal(card.opacity, 1);
    assert.equal(card.unfoldProgress, 1);
  }
  assert.equal(settled[0].x, -(420 + 24));
  assert.equal(settled[1].x, 0);
  assert.equal(settled[2].x, 420 + 24);
  assert.equal(settled[0].y, -(196 + 24) / 2);
  assert.equal(settled[3].y, (196 + 24) / 2);
});

test('computeCylinderToGridTransform centers 5-card (3+2) and 9-card (9x1 & 5+4) grids symmetrically', () => {
  const expLayout = {
    cols: 3,
    cardWidth: 500,
    cardHeight: 240,
    gapX: 28,
    gapY: 26,
    radius: 620,
  };

  const settledExp = Array.from({ length: 5 }, (_, i) =>
    computeCylinderToGridTransform(i, 5, 1, expLayout)
  );
  // Top row (3 items): -528, 0, +528
  assert.equal(settledExp[0].x, -528);
  assert.equal(settledExp[1].x, 0);
  assert.equal(settledExp[2].x, 528);
  // Bottom row (2 items): centered symmetrically at -264 and +264
  assert.equal(settledExp[3].x, -264);
  assert.equal(settledExp[4].x, 264);

  // 9-card single-row widescreen Arsenal layout
  const arsenalRowLayout = {
    cols: 9,
    cardWidth: 180,
    cardHeight: 210,
    gapX: 20,
    gapY: 20,
    radius: 600,
  };
  const settledArsenal = Array.from({ length: 9 }, (_, i) =>
    computeCylinderToGridTransform(i, 9, 1, arsenalRowLayout)
  );
  assert.equal(settledArsenal[4].x, 0);
  assert.equal(settledArsenal[0].x, -800);
  assert.equal(settledArsenal[8].x, 800);
  assert.equal(settledArsenal[0].y, 0);

  // Depth-sorted painter's order during cylinder orbit: frontmost card always has higher zIndex than rear cards
  // and all zIndex values remain strictly positive (>= 10) even for large widescreen radii
  const wideLayout = { ...expLayout, radius: 820 };
  const orbitCards = Array.from({ length: 5 }, (_, i) =>
    computeCylinderToGridTransform(i, 5, 0.2, wideLayout)
  );
  const sortedByZ = [...orbitCards].sort((a, b) => a.z - b.z);
  assert.ok(sortedByZ[sortedByZ.length - 1].zIndex > sortedByZ[0].zIndex);
  for (const card of orbitCards) {
    assert.ok(card.zIndex >= 10);
  }
});

test('computeScrollTrackProgress maps live viewport geometry cleanly into [0, 1]', () => {
  assert.equal(computeScrollTrackProgress(200, 2400, 1000), 0);
  assert.equal(computeScrollTrackProgress(0, 2400, 1000), 0);
  assert.equal(computeScrollTrackProgress(-700, 2400, 1000), 0.5);
  assert.equal(computeScrollTrackProgress(-1400, 2400, 1000), 1);
  assert.equal(computeScrollTrackProgress(-1800, 2400, 1000), 1);
  assert.equal(computeScrollTrackProgress(-100, 800, 1000), 0);
});

test('computeFitCardHeight keeps 2-row sticky sections within compact laptop viewports without clipping', () => {
  // Compact 1366x660 laptop viewport -> stickyHeight = 580px
  const compactCardH = computeFitCardHeight(260, 580, 104, 2, 12, 148, 64);
  assert.ok(compactCardH >= 148 && compactCardH <= 260);
  const totalCompactContent = 104 + (compactCardH * 2 + 12 + 16) + 44;
  assert.ok(totalCompactContent <= 580);

  // Full desktop 1440x900 viewport -> stickyHeight = 820px preserves full desired card height
  const fullCardH = computeFitCardHeight(260, 820, 104, 2, 20, 148, 64);
  assert.equal(fullCardH, 260);
});

test('computeIntroTimeline progresses accurately through drop, exclamation, unfold, morph, dropTitle, starfield, portrait, and exit', () => {
  const sDrop = computeIntroTimeline(150);
  assert.equal(sDrop.phase, 'drop');
  assert.ok(sDrop.dotYVh < 0);
  assert.equal(sDrop.stemProgress, 0);
  assert.equal(sDrop.isDone, false);

  const sExclaim = computeIntroTimeline(880);
  assert.equal(sExclaim.phase, 'exclamation');
  assert.ok(sExclaim.stemProgress > 0.8);
  assert.equal(sExclaim.unfoldProgress, 0);

  const sUnfold = computeIntroTimeline(1550);
  assert.equal(sUnfold.phase, 'unfold');
  assert.ok(sUnfold.unfoldProgress > 0.3 && sUnfold.unfoldProgress < 0.7);

  const sMorph = computeIntroTimeline(2780);
  assert.equal(sMorph.phase, 'morph');
  assert.ok(sMorph.morphProgress > 0.3 && sMorph.morphProgress < 0.7);

  const sDropTitle = computeIntroTimeline(3680);
  assert.equal(sDropTitle.phase, 'dropTitle');
  assert.equal(sDropTitle.morphProgress, 1);
  assert.ok(sDropTitle.titleDropProgress > 0.3 && sDropTitle.titleDropProgress < 0.8);

  const sStarfield = computeIntroTimeline(4450);
  assert.equal(sStarfield.phase, 'starfield');
  assert.ok(sStarfield.particleAlpha > 0.8);
  assert.equal(sStarfield.titleDropProgress, 1);

  const sPortrait = computeIntroTimeline(5900);
  assert.equal(sPortrait.phase, 'portrait');
  assert.ok(sPortrait.convergeProgress > 0.8);
  assert.equal(sPortrait.navOpacity, 1);
  assert.equal(sPortrait.subtitleOpacity, 1);
  assert.equal(sPortrait.exitOpacity, 1);

  const sExit = computeIntroTimeline(6750);
  assert.equal(sExit.phase, 'exit');
  assert.ok(sExit.exitProgress > 0.3 && sExit.exitProgress < 0.8);
  assert.ok(sExit.exitOpacity > 0.2 && sExit.exitOpacity < 0.7);
  assert.equal(sExit.isDone, false);

  const sEnd = computeIntroTimeline(INTRO_TOTAL_DURATION_MS + 50);
  assert.equal(sEnd.isDone, true);
  assert.equal(sEnd.overallProgress, 1);
  assert.equal(sEnd.exitProgress, 1);
  assert.equal(sEnd.exitOpacity, 0);
});

test('computeIntroMorphSlots sweeps left-to-right from YADHUSURYA into PORTFOLIO and computeIntroUnfoldState unfolds letters sequentially', () => {
  const startSlots = computeIntroMorphSlots('YADHUSURYA', 'PORTFOLIO', 0);
  assert.equal(startSlots.map((s) => s.char).join(''), 'YADHUSURYA');

  const midSlots = computeIntroMorphSlots('YADHUSURYA', 'PORTFOLIO', 0.42);
  const midWord = midSlots.map((s) => s.char).join('');
  assert.ok(midWord.startsWith('PORT'));
  assert.ok(midWord.endsWith('RYA'));

  const endSlots = computeIntroMorphSlots('YADHUSURYA', 'PORTFOLIO', 1);
  const visibleEnd = endSlots
    .filter((s) => s.widthFactor > 0.01)
    .map((s) => s.char)
    .join('');
  assert.equal(visibleEnd, 'PORTFOLIO');

  const earlyUnfold = computeIntroUnfoldState('YADHUSURYA', 0.25);
  assert.ok(earlyUnfold.letters[0].opacity > 0.5);
  assert.equal(earlyUnfold.letters[9].opacity, 0);
  assert.ok(earlyUnfold.exclamation.rotateDeg < -20);

  const doneUnfold = computeIntroUnfoldState('YADHUSURYA', 1);
  for (const l of doneUnfold.letters) {
    assert.equal(l.opacity, 1);
    assert.equal(l.rotZ, 0);
  }
});

test('samplePortraitParticlesFromRgba removes exterior white background, preserves enclosed white shirt, and outputs yellow, crimson, and white dots', () => {
  // Build a 60x60 synthetic portrait: pure white background, dark blazer frame enclosing a crisp white shirt + warm skin face
  const w = 60;
  const h = 60;
  const rgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const off = (y * w + x) * 4;
      let r = 255;
      let g = 255;
      let b = 255;
      if (x >= 12 && x <= 48 && y >= 10 && y <= 52) {
        // Dark blazer outer region
        r = 34;
        g = 42;
        b = 68;
        if (x >= 22 && x <= 38 && y >= 14 && y <= 28) {
          // Warm skin face
          r = 195;
          g = 135;
          b = 98;
        } else if (x >= 24 && x <= 36 && y >= 32 && y <= 46) {
          // Enclosed crisp white dress shirt (must survive exterior flood-fill!)
          r = 248;
          g = 248;
          b = 248;
        }
      }
      rgba[off] = r;
      rgba[off + 1] = g;
      rgba[off + 2] = b;
      rgba[off + 3] = 255;
    }
  }

  const sampled = samplePortraitParticlesFromRgba(rgba, w, h, 1440, 900);
  const portraitDots = sampled.filter((p) => p.isSilhouette);
  assert.ok(portraitDots.length > 500);

  const redCount = portraitDots.filter((p) => p.tone === 'crimson').length;
  const yellowCount = portraitDots.filter((p) => p.tone === 'yellow').length;
  const whiteCount = portraitDots.filter((p) => p.tone === 'white').length;
  assert.ok(redCount > 100);
  assert.ok(yellowCount > 100);
  assert.ok(whiteCount > 40);

  // Confirm ZERO edge-clamped start positions
  const edgeClamped = portraitDots.filter(
    (p) => p.startY <= 0.001 || p.startY >= 899.999 || p.startX <= 0.001 || p.startX >= 1439.999
  );
  assert.equal(edgeClamped.length, 0);

  // Fallback ambient generator also includes crimson, yellow, and white stars
  const fallback = generateIntroParticles(1440, 900);
  assert.ok(fallback.some((p) => p.tone === 'yellow'));
  assert.ok(fallback.some((p) => p.tone === 'crimson'));
  assert.ok(fallback.some((p) => p.tone === 'white'));
});

