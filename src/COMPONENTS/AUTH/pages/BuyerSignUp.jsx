import SignUpForm from "../components/SignUpForm";
import photo from "../../../assets/img/signinimg.webp";

const BuyerSignUp = () => (
  <SignUpForm
    role='buyer'
    image={photo}
    message='Fresh produce, straight from the grower'
    title='Join as a buyer'
    subtitle='Create an account to make offers on fresh produce.'
    signInPath='/buyersignin'
    homePath='/buyersoverview'
  />
);

export default BuyerSignUp;
