(function(){var b=document.querySelectorAll('[data-view]');if(!b.length)return;
b.forEach(function(x){x.addEventListener('click',function(){document.body.setAttribute('data-v',x.getAttribute('data-view'));b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')})})});})();
