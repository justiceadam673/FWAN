import SignUpForm from "../components/SignUpForm";
import photo from "../../../assets/img/signupimg.webp";

const FarmerSignUp = () => (
  <SignUpForm
    role='farmer'
    image={photo}
    message='Your harvest, in front of more buyers'
    title='Join as a farmer'
    subtitle='Create an account to list your produce and receive offers.'
    signInPath='/farmersignin'
    homePath='/farmersoverview'
  />
);

export default FarmerSignUp;
