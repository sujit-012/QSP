let x = document.getElementById("counter");
let btn = document.getElementById("btn");

let check = true;
let interval;
let min = 0;
let sec = 0;
let hr = 0;

let clock = () => {
  if (check) {
    interval = setInterval(() => {
      if (sec > 59) {
        sec = 0;
        min++;

        if (min > 59) {
          min = 0;
          hr++;

          if (hr > 12) {
            hr = 1;
          }
        }
      }

      sec++;

      if (sec <= 9) {
        sec = "0" + sec;
      }

      let h = hr;
      if (hr <= 9) {
        h = "0" + hr;
      }

      let m = min;
      if (min <= 9) {
        m = "0" + min;
      }

      x.innerText = `${h} : ${m} : ${sec}`;
    }, 1000);

    check = false;
    btn.innerText = "Stop";
  } else {
    clearInterval(interval);
    btn.innerText = "Start";
    check = true;
  }
};

let reset = () => {
  min = 0;
  sec = 0;
  hr = 0;
  btn.innerText = "Start";
  x.innerText = "00 : 00 : 00";
  check = true;
  clearInterval(interval);
};
