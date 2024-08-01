const { dbconnection } = require("./src/config/dbConf");
const { app } = require("./src/server")

dbconnection()
       .then(() => {
              app.listen(3000, () => {
                     console.log('servidor escuchando en el puerto 3000');
              })
       })
        .catch((err) => {
           console.error(err);
         })

