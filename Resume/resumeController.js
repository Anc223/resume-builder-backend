const resumeschema = require("./resumeSchema");

const userdata = (req, res) => {
    let user = new resumeschema({
        name: req.body.name,
        email: req.body.email,
        contact: req.body.contact,
        address: req.body.address,
        degree: req.body.degree,
        institution: req.body.institution,
        cgpa: req.body.cgpa,
        companyname: req.body.companyname,
        position: req.body.position,
        duration: req.body.duration,
        skills:req.body.skills,
        languages:req.body.languages,
    });

    user.save()
        .then((result) => {
            res.json({
                msg: "saved",
                data: result,
                status: 200
            });
        })
        .catch((err) => {
            console.log(err);
            res.status(500).json({
                msg: "error saving user",
                error: err,
                status: 500
            });
        });
};

const viewresume = (req, res) => {
  resumeschema.find()
    .then((result) => {
      res.status(200).json({
        msg: "Successfully found resumes",
        data: result
      });
    })
    .catch((err) => {
      console.error(err);
      res.status(500).json({
        msg: "Server error while fetching resumes",
      });
    });
};

const viewresbyId = ((req, res) => {
    resumeschema.findById({ _id: req.params.id })
        .then((result) => {
            res.json({
                msg: "successfully find",
                data: result
            })

        })
        .catch((err) => {
            console.log(err);
        })
})


const updtresume = ((req, res) => {
    resumeschema.findByIdAndUpdate({ _id: req.params.id }, {
        name: req.body.name,
        email: req.body.email,
        contact: req.body.contact,
        address: req.body.address,
        degree: req.body.degree,
        institution: req.body.institution,
        cgpa: req.body.cgpa,
        companyname: req.body.companyname,
        position: req.body.position,
        duration: req.body.duration,
        skills: req.body.skills,
        languages: req.body.languages,
    })
        .then((result) => {
            res.json({
                msg: " Updated successfully ",
            })
                .then((result) => {
                    res.json({
                        msg: "successfully find",
                        data: result
                    })

                })
        })

        .catch((err) => {
            console.log(err);
        })
})



module.exports = { userdata, viewresume,viewresbyId ,updtresume };
