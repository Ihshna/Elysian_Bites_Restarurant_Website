const mongoose = require('mongoose'); 
 
const TableSchema = new mongoose.Schema({ 
  number: Number, 
  capacity: Number 
}); 
 
module.exports = mongoose.model('Table', TableSchema); 