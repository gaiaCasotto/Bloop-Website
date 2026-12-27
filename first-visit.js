// Let the fruit fall only on the first landing of a visit; afterwards the bowl is already full.
// Loaded in <head> without defer so the class is set before the first paint.
try {
  if (sessionStorage.getItem('bloop-fruit-fell') || location.hash === '#app') document.documentElement.classList.add('no-drop');
  sessionStorage.setItem('bloop-fruit-fell', '1');
} catch (e) {}
