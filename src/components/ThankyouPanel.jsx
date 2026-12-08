import { FaCheckCircle } from "react-icons/fa";

const ThankyouPanel = () => {
  return (
    <div className="lg:pl-9 sm:pl-15 lg:pt-10 pr-10 sm:pt-15 pb-7 bg-espresso text-tertiary lg:rounded-3xl hover:shadow-lg active:shadow-lg hover:-translate-y-1 active:-translate-y-2 transition-all duration-300 lg:h-100 lg:w-[40vw] sm:h-[40vh] sm:w-[85vw] sm:rounded-4xl text-center">
        <FaCheckCircle size={80} className="text-green-600 mx-auto mb-5 lg:flex sm:hidden" />
        <FaCheckCircle size={150} className="text-green-600 mx-auto mb-5 mt-8 lg:hidden sm:flex" />
      <p className="lg:pb-5 sm:pb-10 pr-2 lg:text-5xl sm:text-8xl">Thank you for reaching out.</p>
      <p className="lg:text-base sm:text-4xl">  Your message has been received, and I'll be in touch with you soon. Looking forward to connecting with you!</p>
    </div>
  )
}

export default ThankyouPanel
