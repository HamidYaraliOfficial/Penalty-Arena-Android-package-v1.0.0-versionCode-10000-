// simulate old WebView: remove modern APIs before page scripts run
['WeakRef','FinalizationRegistry','globalThis'].forEach(function(k){try{delete window[k]}catch(e){}try{window[k]=undefined}catch(e){}});
try{Element.prototype.replaceChildren=undefined}catch(e){}
try{Array.prototype.flat=undefined;Array.prototype.flatMap=undefined;Array.prototype.at=undefined;Object.fromEntries=undefined;String.prototype.replaceAll=undefined;Promise.allSettled=undefined}catch(e){}
