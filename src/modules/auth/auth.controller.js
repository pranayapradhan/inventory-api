class AuthController {
  registerUser = (req, res, next) => {
    res.json({
      data: req.body,
      message: "Register Data",
      status: "SUCCESS",
      options: null,
    });
  };

  activateUser = (req, res, next) => {
    let params = req.params;
    const headers = req.headers;
    const query = req.query;

    res.json({
      data: {
        params,
        headers,
        query,
      },
      message: "Token data",
      status: "SUCCESS",
      options: null,
    });
  };

  loginUser = (req, res, next) => {
    res.json({
      data: null,
      message: "Login Success",
      status: "SUCCESS",
      options: null,
    });
  };

  forgetPasswordRequest = (req, res, next) => {
    res.json({
      data: null,
      message: "Forget password route",
      status: "SUCCESS",
      options: null,
    });
  };

  forgetPasswordVerifyToken = (req, res, next) => {
    res.json({
      data: req.params.token,
      message: "Forget password token",
      status: "SUCCESS",
      options: null,
    });
  };

  resetPassword = (req, res, next) => {
    res.json({
      data: null,
      message: "Reset password Success",
      status: "SUCCESS",
      options: null,
    });
  };

  loggedInUserProfile = (req, res, next) => {
    res.json({
      data: null,
      message: "Me router",
      status: "SUCCESS",
      options: null,
    });
  };

  logoutUser = (req, res, next) => {
    res.json({
      data: null,
      message: "logout route",
      status: "SUCCESS",
      options: null,
    });
  };

  updateUserById = (req, res, next) => {
    res.json({
      data: req.params.id,
      message: "Register Success",
      status: "SUCCESS",
      options: null,
    });
  };
}

const authCrtl = new AuthController();
module.exports = authCrtl;
