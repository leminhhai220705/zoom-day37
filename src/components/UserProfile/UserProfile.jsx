import withLoading from "../../hoc/withLoading";

// UserProfile component - KHÔNG có logic xử lý loading
const UserProfile = withLoading((props) => {
  const { isLoading } = props;
  return isLoading ? (
    <div>Loading</div>
  ) : (
    <div>
      <h3>User Profile</h3>
      <p>Name: John Doe</p>
      <p>Email: john@example.com</p>
    </div>
  );
});

export default UserProfile;
