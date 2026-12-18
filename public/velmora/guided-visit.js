import {LAST_STOP,LOOP_END} from './tour-navigation.js';

// L’orologio della visita avanza con il rendering. Una scheda in pausa o un
// fotogramma molto lento non possono far saltare intere stanze della barca.
export function createGuidedVisit(onState) {
  let phase='idle', departure=0, destination=0, elapsed=0, waiting=false;
  const setState = next => {
    phase=next;
    onState(next);
  };
  function leg(position){
    departure=position;
    destination=Math.min(LOOP_END,Math.floor(position)+1);
    waiting=false;
    elapsed=0;
  }
  return {
    get playing(){return phase==='playing'},
    play(position){
      if(phase!=='paused' || Math.abs(position-this.position)>.0001){
        this.position=position;
        leg(position);
      }
      setState('playing');
    },
    pause(){
      if(phase==='playing')setState('paused');
    },
    tick(delta, reduced){
      if(phase!=='playing')return null;
      elapsed+=Math.max(0,Math.min(delta,350));
      if(waiting){
        if(elapsed>=3700)leg(this.position);
        return this.position;
      }
      const duration=3100*(destination-departure);
      const t=reduced||duration===0?1:Math.min(1,elapsed/duration);
      this.position=departure+(destination-departure)*t*t*(3-2*t);
      if(t===1){
        this.position=destination===LOOP_END?0:destination;
        elapsed=0;
        waiting=true;
        if(destination===LAST_STOP)setState('finished');
      }
      return this.position;
    },
  };
}
