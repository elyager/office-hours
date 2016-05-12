console.log(document.getElementsByTagName('LI')); //HTMLCollection
console.log(document.getElementsByClassName('item')); //HTMLCollection
console.log(document.querySelectorAll('.item')); //NodeList
console.log(document.getElementById("parent-list")); //HTML Element
console.log(document.querySelector("#parent-list")); //HTML Element
console.log(document.querySelector(".item")); //First HTML Element matching the class
console.log(document.querySelector(".item.special")); //First HTML Element matching the class

document.getElementById('post-1').addEventListener('click', function(e){
	// e.stopPropagation()
	console.log('Post-1 handler');
	console.log(e);
	console.log(e.target);
	console.log(e.currentTarget);
});
// Get the element, add a click listener...
document.getElementById("parent-list").addEventListener("click", function(e) {
	console.log('Parent Handler');
	console.log(e);
	console.log(e.target);
	console.log(e.currentTarget);
	// e.target is the clicked element!
	// If it was a list item
	if(e.target && e.target.nodeName == "LI") {
		// List item found!  Output the ID!
		console.log("List item ", e.target.id.replace("post-", ""), " was clicked!");
	}
});

// Get the parent DIV, add click listener...
document.getElementById("myDiv").addEventListener("click",function(e) {
	// e.target was the clicked element
  if (e.target && e.target.matches("a.classA")) {
    console.log("Anchor element clicked!");
	}

  // var re = new RegExp('\\b'+class+'\\b');
  // re.test(e.target.className);
});
