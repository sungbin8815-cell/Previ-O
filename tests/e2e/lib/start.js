// Start screen → a blank project, in 간편 or 프로 mode; the tutorial bubble (or, on a phone in 간편, the 처음 시작하기 list) is closed with Esc.
exports.blank = async (p, pro) => { await p.click(`[data-uimode="${pro ? 'pro' : 'simple'}"]`); await p.waitForTimeout(600);
  await p.getByRole('button', { name: /^빈 프로젝트/ }).click(); await p.waitForFunction(() => document.getElementById('startScreen').hidden, null, { timeout: 60_000 }); await p.waitForTimeout(1500); // 「여는 중」 first, then the set
  for (let i = 0; i < 4; i++) { const v = await p.evaluate(() => { const c = document.getElementById('coach'), l = document.getElementById('startCard'); return (c && !c.hidden) || (l && !l.hidden); }); if (!v) break; await p.keyboard.press('Escape'); await p.waitForTimeout(300); } };
