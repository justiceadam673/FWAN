import SignUpForm from "../components/SignUpForm";

const BuyerSignUp = () => (
  <SignUpForm
    role='buyer'
    message='Fresh produce, straight from the grower'
    title='Join as a buyer'
    subtitle='Create an account to make offers on fresh produce.'
    signInPath='/buyersignin'
    homePath='/buyersoverview'
  />
);

export default BuyerSignUp;
