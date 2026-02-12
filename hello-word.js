function Helloword (str) {
      return str
}
console.log(Helloword("HELLO WORLD"));

//création d'un serveur

var http = require('http')

http.createServer(function(request,response)  {

      response.writeHead(200,  { 'content-type': 'text/plain'} )

      response.end('<h1>Hello Node !!!!</h1>')

}).listen(3000)
console.log( 'http://localhost:3000')
