/* CubelySource 1.1.4 — mirror saved Appearance settings on the standalone Updates page. */
(() => {
  'use strict';
  const DATA_KEY = 'cubecoach_v1_data';
  const clamp = (value, min, max, fallback) => {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(min, Math.min(max, Math.round(number))) : fallback;
  };
  const FONT_STACKS = {
    inter: 'Inter,system-ui,-apple-system,"Segoe UI",sans-serif', system: 'system-ui,-apple-system,"Segoe UI",sans-serif',
    arial: 'Arial,Helvetica,sans-serif', helvetica: 'Helvetica,Arial,sans-serif', roboto: 'Roboto,Arial,sans-serif',
    'open-sans': '"Open Sans",Arial,sans-serif', lato: 'Lato,Arial,sans-serif', montserrat: 'Montserrat,Arial,sans-serif',
    poppins: 'Poppins,Arial,sans-serif', nunito: 'Nunito,Arial,sans-serif', raleway: 'Raleway,Arial,sans-serif',
    ubuntu: 'Ubuntu,Arial,sans-serif', 'fira-sans': '"Fira Sans",Arial,sans-serif',
    'source-sans': '"Source Sans 3","Source Sans Pro",Arial,sans-serif', georgia: 'Georgia,serif',
    merriweather: 'Merriweather,Georgia,serif', playfair: '"Playfair Display",Georgia,serif',
    garamond: 'Garamond,"Times New Roman",serif', verdana: 'Verdana,sans-serif', tahoma: 'Tahoma,sans-serif'
  };
  function applySavedAppearance() {
    let settings = {};
    try {
      const saved = JSON.parse(localStorage.getItem(DATA_KEY) || 'null');
      if (saved && saved.settings && typeof saved.settings === 'object') settings = saved.settings;
    } catch (_) { /* Use the standard app appearance if storage is unavailable. */ }

    const hue = clamp(settings.accentHue, 0, 360, 325);
    const saturation = clamp(settings.accentSaturation, 0, 100, 49);
    const lightness = clamp(settings.accentLightness, 0, 100, 71);
    const storedRadius = Number(settings.cornerRadius);
    const legacyDefaultRadius = Number(settings.cornerRadiusDefaultVersion || 0) < 2 && storedRadius === 14;
    const radius = legacyDefaultRadius ? 5 : clamp(settings.cornerRadius, 0, 28, 5);
    const fontScale = clamp(settings.generalFontSize, 85, 120, 100) / 100;
    const containerLightness = Math.max(16, Math.min(36, Math.round(lightness * 0.42)));
    const containerSaturation = Math.round(saturation * 0.58);
    const secondaryHue = (hue + 300) % 360;
    const root = document.documentElement;
    root.style.setProperty('--accent', `hsl(${hue} ${saturation}% ${lightness}%)`);
    root.style.setProperty('--accent-container', `hsl(${hue} ${containerSaturation}% ${containerLightness}%)`);
    root.style.setProperty('--secondary', `hsl(${secondaryHue} ${Math.min(55, Math.max(20, saturation))}% 78%)`);
    root.style.setProperty('--radius-scale', String((radius / 14).toFixed(3)));
    root.style.setProperty('--font-scale', String(fontScale));
    root.style.setProperty('--app-font', FONT_STACKS[settings.globalFont] || FONT_STACKS.inter);
    root.classList.toggle('christmas-theme', settings.christmasTheme === true);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.content = settings.christmasTheme ? '#141a17' : '#171717';
  }
  applySavedAppearance();
  window.addEventListener('storage', event => {
    if (event.key === DATA_KEY) applySavedAppearance();
  });
})();
