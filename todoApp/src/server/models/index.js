var mongoose = require('mongoose');

var TaskSchema = new mongoose.Schema({
  content: {type: String, default: ''},
  completed: {type: Number, default: 0}
});

module.exports =  mongoose.model('Task', TaskSchema);
