import { useState } from "react";
import Steps from "./Steps";

function Form()
{
  
const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  gender: "",
  country: "",

  experience: "",
  skills: [],
  employment: "",
  currentCompany: "",
  expectedSalary: "",

  about: "",
  portfolio: "",
  notifications: false,
  termsAccepted: false
});

const [errors, setErrors] = useState({});
const [isSubmitting, setIsSubmitting] = useState(false);
const [currentStep , setCurrentStep] = useState(1);



    return(<>
    <Steps
    currentStep={currentStep}
    />
    <form>

    </form>
    </>)
}

export default Form