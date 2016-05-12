function Node(data) {
  this.data = data;
  this.next = null;
}

function SinglyList() {
  this._length = 0;
  this._head = null;
  this._tail = null;
}

SinglyList.prototype = {
  add: function(value) {
    var node = new Node(value),
        currentNode = this._head;

        //an empyt list
        if (!currentNode) {
          this._head = node;
          this._tail = node;
          this._length++;

          return node;
        }

        //non empty list
        while (currentNode.next) {
          currentNode = currentNode.next;
        }
        currentNode.next = node;
        this._tail = node;
        this._length++;

        return node;
  },

  addFirst: function(value) {
    var node = new Node(value),
        currentNode = this._head;

        //an empyt list
        if (!currentNode) {
          this._head = node;
          this._tail = node;
          this._length++;

          return node;
        }

        node.next = currentNode;
        this._head = node;

        return node;
  },

  searchNodeAt: function (position) {
      var currentNode = this._head,
          length = this._length,
          count = 1,
          message = {error: 'Error: non-existent node in this list'};

      // an invalid position
      if (length === 0 || position < 1 || position > length) {
        throw new Error(message.error);
      }

      // valid position
      while (count < position) {
        currentNode = currentNode.next;
        count++;
      }

      return currentNode;
  },

  firstNode: function () {
    return this._head;
  },

  lastNode: function () {
    return this._tail;
  },

  remove: function (position) {
    var currentNode = this._head,
        length = this._length,
        count = 1,
        message = {error: 'Error: non-existent node in this list'},
        beforeNodeToDelete = null,
        deletedNode = null;

        // an invalid position
        if (length === 0 || position < 1 || position > length) {
          throw new Error(message.error);
        }

        //the firs node is removed
        if (position === 1) {
          this._head = currentNode.next;
          this._tail = (position === length) ? null : this._tail;
          deletedNode = currentNode;
          currentNode = null;
          this._length--;

          return deletedNode;
        }

        //any other node is removed
        while (count < position) {
          beforeNodeToDelete = currentNode;
          currentNode = currentNode.next;
          count++;
        }

        this._tail = (position === length) ? beforeNodeToDelete : this._tail;
        beforeNodeToDelete.next = currentNode.next;
        deletedNode = currentNode;
        currentNode = null;

        this._length--;

        return deletedNode;
  },

  removeFirst: function () {
    var currentNode = this._head,
        length = this._length,
        message = {error: 'Error: non-existent node in this list'},
        deletedNode = null;

        if (length === 0) {
          throw new Error(message.error);
        }

        this._head = currentNode.next;
        this._tail = (length === 1) ? null : this._tail;
        deletedNode = currentNode;
        currentNode = null;
        this._length--;

        return deletedNode;

  },

  removeLast: function () {
    var currentNode = this._head,
        length = this._length,
        count = 1,
        message = {error: 'Error: non-existent node in this list'},
        beforeNodeToDelete = null,
        deletedNode = null;

        if (length === 0) {
          throw new Error(message.error);
        }

        if (length === 1) {
          deletedNode = currentNode;
          this._head = null;
          this._tail = null;
          this._length--;
          return deletedNode;
        }

        while (count < length) {
          beforeNodeToDelete = currentNode;
          currentNode = currentNode.next;
          count++;
        }

        this._tail = beforeNodeToDelete;
        deletedNode = currentNode;
        beforeNodeToDelete.next = null;
        currentNode = null;
        this._length--;

        return deletedNode;
  }
};
