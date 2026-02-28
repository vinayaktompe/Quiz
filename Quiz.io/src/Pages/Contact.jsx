import contact from '../assets/contactgreyps.png'

const Contact = () => {
  return (
    <div className='flex flex-col '>
      <div className='bg-gray-200 p-2 rounded-2xl flex '>
          <div><h1 className='text-2xl font-bold'>Contact Us</h1>
      <p >We’d love to hear from you!</p>
      <p>Whether you have a question about quizzes, features, feedback, or anything else — our team is ready to help.</p></div>
      
        
      

      </div>
     
      <div className='flex  items-center gap-10'>
<div >
 <img className='h-60  ' src={contact} alt="" />
</div>
        
        <div className='flex  flex-col  items-start justify-center gap-6 p-4 rounded-2xl  h-100 w-100'>
           
          <div >
            <p className='font-semibold border-b-2 border-orange-500 w-fit'><span><i class="ri-map-pin-line"></i></span> Our Location</p>
            <p>Chatrapati Sambhaji Nagar , Maharastra , India</p>
          </div>
          <div>
            <p className='font-semibold border-b-2 border-orange-500 w-fit'><span><i class="ri-mail-line"></i></span> Email</p>
            <p>Support@gmail.com</p>
          </div>
          <div>
            <p className='font-semibold border-b-2 border-orange-500 w-fit'><span><i class="ri-phone-line"></i></span> Phone</p>
            <p>9175873439</p>
          </div>


        </div>


        <div>
          <form action="" className="flex flex-col gap-2 w-100">

          <h1 className='text-2xl font-semibold'>Get in Touch</h1>
          <p>Have questions or suggestions?
            Fill out the form below and we’ll get back to you as soon as possible.</p>


            <input
              type="name"
             placeholder="Enter Your Name"
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              id="email"
              placeholder="Enter Your Email"
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="text"
              
              placeholder="Enter Your Subject"
              className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea name="" id=""
            placeholder='Enter Your Massage'
            className='px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
            ></textarea>




            <button

              className="bg-blue-500 text-white py-2 rounded-lg font-medium hover:bg-blue-600 transition duration-200"
            >
             Submit
            </button>





          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact