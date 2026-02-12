
var fs = require('fs')

fs.readFile('welcom.txt',function(err,data){

   if(err) return console.err(err) 
      
      console.log(data.toString())

}
)
console.log("programme términer")