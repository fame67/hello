const express = require('express');
function getData(req,res){
  res.send("hello");
}

module.exports = { getData };