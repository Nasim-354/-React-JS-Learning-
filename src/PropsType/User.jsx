import React from "react";
import PropTypes from "prop-types";

function User(props) {
  return (
    <div>
      <h3>{props.user}</h3>
      <h3>{props.userId}</h3>
    </div>
  );
}

User.propTypes = {
  user: PropTypes.string,
  userId: PropTypes.string,
};
User.defaultProps = {
  user: "DefaultName",
  userId: "DefaultUserId",
};

export default User;
