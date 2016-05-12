Element.prototype.cuando = function (eventName, filter, handler) {
  this.addEventListener(eventName, function(e){
    var target = e.target;
    if(target.matches(filter)) {
      handler();
    }
  });
};

var saludo = function() { alert('Hi There');};
document.querySelector("#parent-list").cuando('click', 'li', saludo);
document.querySelector("#myDiv").cuando('click', '.classA', saludo);
