// MegaEvolve handshake scheduler: never queue another simulation batch until acknowledged.
let timer, running = false, waiting = false, period = 20, generation = 0;
function tick(){
    if (!running){ return; }
    if (!waiting){ waiting = true; self.postMessage({loop:'main', generation}); }
    timer = setTimeout(tick, period);
}
self.addEventListener('message', ({data}) => {
    if (data.loop === 'clear'){
        running = false; waiting = false; generation++; clearTimeout(timer);
    }
    else if (data.loop === 'start'){
        clearTimeout(timer); generation++; period = Math.max(0, Number(data.period) || 0);
        running = true; waiting = false; tick();
    }
    else if (data.loop === 'done' && data.generation === generation){ waiting = false; }
});
