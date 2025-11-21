// Dropdown populate
const hoursSelect = document.getElementById('hours');
const minutesSelect = document.getElementById('minutes');
const secondsSelect = document.getElementById('seconds');

for(let i=0;i<=12;i++){
    let opt = document.createElement('option');
    opt.value = i.toString().padStart(2,'0');
    opt.text = i.toString().padStart(2,'0');
    hoursSelect.add(opt);
}

for(let i=0;i<60;i++){
    let optM = document.createElement('option');
    optM.value = i.toString().padStart(2,'0');
    optM.text = i.toString().padStart(2,'0');
    minutesSelect.add(optM);

    let optS = document.createElement('option');
    optS.value = i.toString().padStart(2,'0');
    optS.text = i.toString().padStart(2,'0');
    secondsSelect.add(optS);
}

// Clock update
const clock = document.getElementById('clock');
let alarms = [];
const alarmSound = document.getElementById('alarm-sound');
const alarmControls = document.getElementById('alarm-controls');
let currentRingingAlarm = null;

function updateClock(){
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    let displayHours = hours % 12 || 12;
    let h = displayHours.toString().padStart(2,'0');
    let m = minutes.toString().padStart(2,'0');
    let s = seconds.toString().padStart(2,'0');

    clock.textContent = `${h}:${m}:${s} ${ampm}`;

    checkAlarm(h,m,s,ampm);
}

setInterval(updateClock,1000);
updateClock();

// Set alarm
document.getElementById('set-alarm').addEventListener('click', ()=>{
    const h = hoursSelect.value;
    const m = minutesSelect.value;
    const s = secondsSelect.value;
    const ap = document.getElementById('ampm').value;

    if(!h || !m || !s){
        alert('Please select valid time!');
        return;
    }

    const alarmTime = `${h}:${m}:${s} ${ap}`;
    if(!alarms.includes(alarmTime)) alarms.push(alarmTime);
    renderAlarms();
});

// Clear alarms
document.getElementById('clear-alarm').addEventListener('click', ()=>{
    alarms = [];
    renderAlarms();
    stopAlarm();
    alert('All alarms cleared!');
});

// Render alarm list
function renderAlarms(){
    const list = document.getElementById('alarms-list');
    list.innerHTML='';
    alarms.forEach((alarm,index)=>{
        const div = document.createElement('div');
        div.textContent = alarm + ' ';
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.onclick = ()=>{
            alarms.splice(index,1);
            renderAlarms();
        }
        div.appendChild(delBtn);
        list.appendChild(div);
    });
}

// Check alarm
function checkAlarm(h,m,s,ampm){
    const currentTime = `${h}:${m}:${s} ${ampm}`;
    if(alarms.includes(currentTime)){
        currentRingingAlarm = currentTime;
        alarmSound.play();
        alarmControls.style.display = 'block';
        document.body.style.background = '#ff4444';
    }
}

// Stop alarm
function stopAlarm(){
    alarmSound.pause();
    alarmSound.currentTime = 0;
    alarmControls.style.display = 'none';
    document.body.style.background = '#1e1e2f';
    if(currentRingingAlarm){
        alarms = alarms.filter(a => a !== currentRingingAlarm);
        currentRingingAlarm = null;
        renderAlarms();
    }
}

document.getElementById('stop-alarm').addEventListener('click', stopAlarm);

// Snooze alarm (+5 minutes)
document.getElementById('snooze-alarm').addEventListener('click', ()=>{
    if(currentRingingAlarm){
        alarmSound.pause();
        alarmSound.currentTime = 0;
        document.body.style.background = '#1e1e2f';
        alarmControls.style.display = 'none';

        let [h,m,s,ap] = currentRingingAlarm.split(/[: ]/);
        let date = new Date();
        date.setHours(ap==='AM' ? parseInt(h)%12 : (parseInt(h)%12)+12);
        date.setMinutes(parseInt(m)+1);
        date.setSeconds(parseInt(s));

        let newH = date.getHours()%12 || 12;
        let newM = date.getMinutes();
        let newS = date.getSeconds();
        let newAMPM = date.getHours()>=12?'PM':'AM';

        let newAlarm = `${newH.toString().padStart(2,'0')}:${newM.toString().padStart(2,'0')}:${newS.toString().padStart(2,'0')} ${newAMPM}`;
        alarms.push(newAlarm);
        currentRingingAlarm = null;
        renderAlarms();
        alert(`⏰ Alarm snoozed for 1 minutes!`);
    }
});
