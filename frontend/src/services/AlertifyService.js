import * as alertify from "alertifyjs";
import "alertifyjs/build/css/alertify.css";
import "alertifyjs/build/css/themes/default.css";

class AlertifyService {
  alert(message) {
    alertify.alert(message, function () {
      alertify.error(message);
    });
    return true;
  }

  successMessage(message) {
    alertify.success(message);
    return true;
  }

  errorMessage(message) {
    alertify.error(message);
    return true;
  }
}

export default new AlertifyService();
