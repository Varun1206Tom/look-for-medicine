const constant = {
  sendInternalServerErrorMsg: (res) => {
    return res.status(500).json({ error: "Internal Server Error" });
  },
};
