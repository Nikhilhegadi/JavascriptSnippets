const clockName = document.getElementById('clock')
// const clockName = document.querySelector('#clock')


setInterval(function(){
  let date =  new Date()
  //console.log(date.toLocaleTimeString());
  clock.innerHTML = date.toLocaleTimeString();
},1000)