function Node(data) {
  this.data = data;
  this.next = null;
  this.prev = null;
}

function DoubleList() {
  this._length = 0;
  this._head = null;
  this._tail = null;
}

DoubleList.prototype = {
  add: function(value) {
    var node = new Node(value);
    var tailNode = this._tail;
    var length = this._length;

    if (length === 0) {
      this._head = node;
      this._tail = node;
    } else {
      tailNode.next = node;
      node.prev = tailNode;
      this._tail = node;
    }

    this._length++;
      return node;
  },

  addFirst: function(value) {
    var node = new Node(value);
    var headNode = this._head;
    var length = this._length;

    if (length === 0) {
      this._head = node;
      this._tail = node;
    } else {
      node.next = headNode;
      headNode.prev = node;
      this._head = node;
    }

    this._length++;
      return node;
  },

  getNodeAt: function(position) {
    var currentNode = this._head;
    var length = this._length;
    var count = 1;
    var message = {
      error: 'Error: Node position not valid'
    };

    if (length === 0 || position < 1 || position > length) {
      throw new Error(message.error);
    }

    while (count < position) {
      currentNode = currentNode.next;
      count++;
    }

    return currentNode;
  },

  firstNode: function() {
    return this._head;
  },

  lastNode: function() {
    return this._tail;
  },

  remove: function(position) {
    var length = this._length;
    var message = {
      error: 'Error: Node position not valid'
    };
    var nodeToDelete;
    var previousNode;
    var nextNode;

    if (position === 1) {
      return this.removeFirst();
    }

    if (position === length) {
      return this.removeLast();
    }

    if (length === 0 || position < 1 || position > length) {
      throw new Error(message.error);
    }

    nodeToDelete = this.getNodeAt(position);
    previousNode = nodeToDelete.prev;
    nextNode = nodeToDelete.next;

    previousNode.next = nodeToDelete.next;
    nextNode.prev = nodeToDelete.prev;
      //No sure if I need set to null the next and prev values of the deleted item
      // nodeToDelete.next = null
      // nodeToDelete.prev = null
    this._length--;
      return nodeToDelete;
  },

  removeFirst: function() {
    var headNode = this._head;
    var length = this._length;
    var message = {
      error: 'Error: Cannot delete a node from empty list'
    };

    if (length === 0) {
      throw new Error(message.error);
    }

    if (length == 1) {
      this._head = null;
      this._tail = null;
    } else {
      this._head = headNode.next;
    }

    this._length--;
      return headNode;

  },

  removeLast: function() {
    var tailNode = this._tail;
    var length = this._length;
    var message = {
      error: 'Error: Cannot delete a node from empty list'
    };
    var previousNode;

    if (length === 0) {
      throw new Error(message.error);
    }

    if (length === 1) {
      this._head = null;
      this._tail = null;
    } else {
      previousNode = tailNode.prev;
      this._tail = previousNode;
      previousNode.next = null;
    }

    this._length--;
      return tailNode;
  },

  toArray: function() {
    var result = [];
    var currentNode = this._head;

    while (currentNode) {
      result[result.length] = currentNode.data;
      currentNode = currentNode.next;
    }

    return result;
  },

  isEmpty: function() {
    return this._head === null;
  },

  makeEmpty: function() {
    this._length = 0;
    this._head = null;
    this._tail = null;
  },

  getSize: function() {
    return this._length;
  }
};
