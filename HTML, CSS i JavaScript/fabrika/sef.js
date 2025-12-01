addEventListener('message',function(poruka_podaci){
    var poruka=poruka_podaci.data;
    postMessage("Rekli ste mi: "+poruka);
});