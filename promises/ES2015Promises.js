function getData(){
  return new Promise(function(resolve, reject) {
    var n = Math.floor(Math.random() * 2) + 1;

    setTimeout(function() {
      if (n === 1) resolve('We get one');
      else reject(new Error('We get other number'));
    }, 500);
  });
}

console.log(getData());
getData()
.then(function(data) {
  console.log(data);
})
.catch(function(error) {
  console.log(error);
});

console.log('some random message');
