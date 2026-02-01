const path = process.env.FILE;
let response;
const { requestResponse } = require("../util");

const Get_File = async (req, res) => {
  const fileName = req.params.name;
  const directoryPath = path;

  res.download(directoryPath + fileName, fileName, (err) => {
    if (err) {
      console.log(err);
      response = { ...requestResponse.server_error };
      res.status(401).json(response);
    }
  });
};

module.exports = { Get_File };
