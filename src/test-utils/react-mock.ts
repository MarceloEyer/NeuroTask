let stateIndex = 0;
const states = [];

export const useState = (initial) => {
  const currentIndex = stateIndex;
  if (states[currentIndex] === undefined) {
    states[currentIndex] = typeof initial === 'function' ? initial() : initial;
  }

  const setVal = (newVal) => {
    if (typeof newVal === 'function') {
      states[currentIndex] = newVal(states[currentIndex]);
    } else {
      states[currentIndex] = newVal;
    }
  };

  const res = [states[currentIndex], setVal];
  stateIndex++;
  return res;
};

export const useEffect = (fn, deps) => {
  fn();
};

export const __resetStates = () => {
  stateIndex = 0;
  states.length = 0;
};

export const __setStateIndex = (val) => {
  stateIndex = val;
};
