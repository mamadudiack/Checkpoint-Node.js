
let nodemail = require('nodemailer')
let transporter = nodemail.createTransport({
    service:  "gmail" ,
    auth: {
        user:"momo77@gmail.com",
        pass:"rRlpzsHxtd"
    }
    })
    let mailOptions = {
       from :"momo77@gmail.com" ,
       to :"astoufall@gmail.com",
       subject:"envoyer un mail en utilisant  node js",
       text:"mail envoyer avec succes "
    }
    transporter.sendMail(mailOptions, function(err,info) {

        if (err) {
            console.log( " erreur:",err)
        } else {
               console.log("mail envoyer:" ,  info.response)
        }
      
    })
