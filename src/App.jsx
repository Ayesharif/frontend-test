import { useState } from 'react'
const optimizationSteps = [
  {
    id: 1,
    image: "./po1.png",
    title: "Comprehensive Consultation",
    description: "In-depth health evaluation and goal assessment."
  },
  {
    id: 2,
    image: "./po2.jpg",
    title: "Personalized Optimization Plan",
    description: "Custom peptide protocol designed around your biology."
  },
  {
    id: 3,
    image: "./po3.png",
    title: "Guided Implementation",
    description: "Ongoing monitoring, adjustments, and medical oversight."
  },
  {
    id: 4,
    image: "./po4.jpg",
    title: "Peak Performance & Longevity",
    description: "Sustained improvements in energy, clarity, recovery, and vitality."
  }
];

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='w-full flex flex-col justify-center items-center'>
      <div className='w-[90%] mt-5 flex justify-center shadow rounded-md'>

        <div className='w-[80%] flex md:flex-row flex-col gap-10 justify-between items-center py-3 '>
          <div className='flex gap-10'>
            <p className='text-lg font-semibold'>Home</p>
            <p className='text-lg font-semibold'>----</p>
            <p className='text-lg font-semibold'>----</p>
            <p className='text-lg font-semibold'>----</p>
          </div>
          <div className='text-gray-600 text-xl border-1 border-gray-600 py-1 px-2 rounded-lg' >
            <p>000-000-000</p></div>
        </div>
      </div>

      <div className='w-[85%] flex flex-col justify-between gap-10  mt-10'>
        <div className='w-full flex md:flex-row flex-col justify-between md:gap-5 gap-10   mt-10'>
          <div className='md:w-[50%] flex flex-col md:text-start text-center gap-3'>
            <p className='sm:text-[55px] text-4xl'>Optimize Your Health.</p>
            <p className='sm:text-[55px] text-4xl'>Elevate Your Performance.</p>
            <p className='sm:text-[55px] text-4xl'>
              Reclaim Your Vitality.</p>
          </div>
         <div className='p-[1px]  bg-gray-400' ></div>
          <div className='md:w-[30%] flex justify-center items-center '>
            <p className='text-lg md:text-start text-center'>Modern medicine is no longer just about treating illness — it’s about optimizing human potential.</p>
          </div>

        </div>
        <div className='w-full relative'>
          <div className='w-full h-[600px]' >
            <img className='w-full h-full object-cover rounded-4xl' src="./p1.png" alt="" />
          </div>
          <div className='sm:w-[550px] pr-5 pt-5 text-lg sm:text-start text-center bg-white rounded-tr-4xl sm:absolute  sm:bottom-0    '>
            <p>Peptide therapy represents the future of personalized health optimization.
              Designed to work with your body's natural signaling systems, peptides help restore balance,
              improve performance, and support long-term vitality so you can grow older without feeling older.</p>
          </div>
        </div>


      </div>
      <div className='w-[85%] flex flex-col md:flex-row justify-between flex- items-center gap-10  mt-10'>

        <div className='md:w-[60%] md:text-start text-center flex flex-col gap-5'>
          <p className='text-5xl font-semibold'>What Is Peptide Therapy?</p>
          <p className='text-lg'>Peptides are short chains of amino acids that act as biological messengers in the body. They signal your cells to perform specific functions – from repairing tissue and improving sleep to enhancing focus and accelerating recovery.</p>
          <p className='text-lg'>As we age, natural peptide production declines. The result? Slower recovery, reduced energy, brain fog, disrupted sleep, and decreased performance.</p>
          <p className='text-lg'>Targeted peptide therapy helps restore those signals optimizing how your body functions at a cellular level.</p>
        </div>
        <div className='grid  place-items-center lg:grid-cols-[200px_210px] grid-rows-[290px_270px] sm:grid-cols-[180px_200px]  gap-5'>
          <img className='w-full h-full object-cover rounded-lg' src="./pw1.jpg" alt="" />
          <img className='w-full h-full object-cover rounded-lg sm:mt-8' src="./pw2.png" alt="" />
          <img className='w-full h-full object-cover rounded-lg' src="./pw3.jpg" alt="" />
          <img className='w-full h-full object-cover rounded-lg sm:mt-8' src="./pw4.png" alt="" />
        </div>
      </div>
      <div className='w-[85%] grid md:grid-cols-2 gap-10  mt-10 z-30'>
        <div className='w-full border-1 border-gray-300 rounded-lg p-5 relative z-30 overflow-hidden'>
          <p className='absolute -bottom-45 right-0 text-[300px]  text-blue-400 z-1 '>01</p>
          <h3 className='text-2xl font-semibold'>Performance Enhancement</h3>
          <ul className='text-lg relative z-10 '>
            <li className=''>. Improved muscle tone and strength</li>
            <li>. Faster workout recovery</li>
            <li>. Increased endurance and stamina</li>
            <li>. Better fat metabolism</li>
          </ul>
        </div>

        <div className='w-full border-1 border-gray-300 rounded-lg p-5 relative z-10 overflow-hidden'>
          <p className='absolute -bottom-45 right-0 text-[300px]  text-blue-400 z-5 '>02</p>
          <h3 className='text-2xl font-semibold'>Cognitive Function</h3>
          <ul className='text-lg relative z-10 '>
            <li>. Sharper focus and clarity</li>
            <li>. Enhanced memory retention</li>
            <li>. Reduced brain fog</li>
            <li>. Mental resilience under stress</li>
          </ul>
        </div>

        <div className='w-full border-1 border-gray-300 rounded-lg p-5 relative z-10 overflow-hidden'>
          <p className='absolute -bottom-45 right-0 text-[300px]  text-blue-400 z-5 '>03</p>
          <h3 className='text-2xl font-semibold'>Vitality & Energy</h3>
          <ul className='text-lg relative z-10 '>
            <li>. Increased natural energy levels</li>
            <li>. Hormonal balance support</li>
            <li>. Improved mood stability</li>
            <li>. Greater overall drive</li>
          </ul>
        </div>

        <div className='w-full border-1 border-gray-300 rounded-lg p-5 relative z-10 overflow-hidden'>
          <p className='absolute -bottom-45 right-0 text-[300px]  text-blue-400 z-5 '>04</p>
          <h3 className='text-2xl font-semibold'>Sleep Optimization</h3>
          <ul className='text-lg relative z-10 '>
            <li>. Deeper restorative sleep</li>
            <li>. Faster sleep onset</li>
            <li>. Improved recovery cycles</li>
            <li>. Balanced circadian rhythm</li>
          </ul>
        </div>

        <div className='w-full border-1 border-gray-300 rounded-lg p-5 relative z-10 overflow-hidden'>
          <p className='absolute -bottom-45 right-0 text-[300px]  text-blue-400 z-5 '>05</p>
          <h3 className='text-2xl font-semibold'>Longevity & Cellular Health</h3>
          <ul className='text-lg relative z-10 '>
            <li>. Supports tissue repair</li>
            <li>. Promotes collagen production</li>
            <li>. Helps maintain lean muscle mass</li>
            <li>. Supports healthy aging pathways</li>
          </ul>
        </div>
      </div>
      <div className='w-[85%] flex flex-col justify-center items-center gap-10  mt-20'>
        <div className='md:w-[70%] text-center flex flex-col gap-5'>

          <p className='text-[45px]'>Why Choose Peptide Therapy?</p>
          <p className='text-[20px]'>Unlike stimulants or temporary performance boosters, peptides work at the cellular communication level — supporting your body’s natural ability to repair, regenerate, and optimize itself.</p>
        </div>
        <div className='w-[85%] flex justify-center items-center gap-10 flex-wrap '>
          <div className='lg:w-[30%] sm:w-[70%] w-full px-15 py-5 text-center shadow-lg rounded  '>
            <p className='text-[20px] '>High-performing professionals</p>
          </div>
          <div className='lg:w-[30%] sm:w-[70%] w-full px-15 py-5 text-center shadow-lg rounded  '>
            <p className='text-[20px] '>Entrepreneurs & executives</p>
          </div>
          <div className='lg:w-[30%] sm:w-[70%] w-full px-15 py-5 text-center shadow-lg rounded  '>
            <p className='text-[20px] '>Athletes & fitness enthusiasts</p>
          </div>
          <div className='lg:w-[30%] sm:w-[70%] w-full px-15 py-5 text-center shadow-lg rounded  '>
            <p className='text-[20px] '>Individuals experiencing age-related decline</p>
          </div>
          <div className='lg:w-[30%] sm:w-[70%] w-full px-15 py-5 text-center shadow-lg rounded  '>
            <p className='text-[20px] '>Anyone ready to optimize their health beyond “normal”</p>
          </div>
        </div>
        <p className='text-[20px] text-center '>If you’re not satisfied with average — peptide therapy was built for you.</p>
      </div>

      <div className='w-[85%] flex lg:flex-row flex-col justify-between items-center gap-10  mt-20'>

        <div className='lg:w-[50%] lg:text-start text-center flex flex-col gap-5'>
          <div>
            <p className='text-[45px] '>Modern Medicine. Personalized for You.</p>
          </div>
          <div className='flex flex-col gap-5'>
            <p className='text-[20px] '>Peptide therapy is not one-size-fits-all.</p>
            <ul className='flex flex-col text-start'>
              <p className='text-[20px] '>Every protocol is tailored based on your goals:</p>
              <li className='text-[20px] '>• Athletic performance</li>
              <li className='text-[20px] '>• Anti-aging & longevity</li>
              <li className='text-[20px] '>• Cognitive enhancement</li>
              <li className='text-[20px] '>• Hormone optimization</li>
              <li className='text-[20px] '>• Weight management</li>
              <li className='text-[20px] '>• Recovery & inflammation support</li>
            </ul>
            <p className='text-[20px]'>Through advanced diagnostics and guided medical oversight, we create a precision protocol designed specifically for your biology.</p>
          </div>
        </div>
        <div className='sm:w-[500px] sm:h-[500px]   '>
          <img className='w-full h-full object-cover rounded-lg' src="./b1.jpg" alt="" />
        </div>
      </div>

      <div className='w-[85%] flex flex-col justify-center items-center gap-10  mt-20'>
        <div className='md:w-[70%] text-center flex flex-col gap-5'>

          <p className='text-[45px]'>Why Choose Peptide Therapy?</p>
          <p className='text-[20px]'>Unlike stimulants or temporary performance boosters, peptides work at the cellular communication level — supporting your body’s natural ability to repair, regenerate, and optimize itself.</p>
        </div>
        <div className='w-full flex md:flex-row flex-col justify-center items-center gap-10 flex-wrap '>
          <div className='md:w-[30%] p-10 text-center md:border-r-2 border-b-2 border-gray-300 '>
            <p className='text-[25px] font-semibold'>This is proactive medicine.</p>
          </div>
          <div className='md:w-[30%] p-10 text-center md:border-r-2 border-b-2 border-gray-300'>
            <p className='text-[25px] font-semibold'>This is performance medicine.</p>
          </div>
          <div className='md:w-[30%] p-10 text-center   '>
            <p className='text-[25px] font-semibold'>This is longevity science.</p>
          </div>
        </div>
      </div>

      <div className='w-[85%] flex md:flex-row flex-col items-center justify-between md:text-start text-center gap-5  mt-10'>
        <div className='md:w-[50%] flex flex-col gap-3'>
          <p className='sm:text-[80px] text-6xl'>Grow Old Without Aging™</p>
          <div>

            <p className='text-[30px]'>Aging is inevitable.</p>
            <p className='text-[30px]'>Decline is optional.</p>
          </div>

        </div>

        <div className='md:w-[30%] flex justify-center items-center '>
          <p className='text-[25px]'>Peptide therapy allows you to stay sharp, strong, and energized — not just today, but for decades to come.</p>
        </div>

      </div>


      <div className='w-[85%] flex flex-col justify-between items-center mt-10'>
        <p className='text-[45px]'>The Process</p>

        <div className='w-full flex md:flex-row flex-col justify-between items-center flex-wrap gap-2 mt-10'>
          {optimizationSteps.map((step) => (
            <div className='sm:w-[300px] flex flex-col justify-center items-center gap-3'>
              <div className='w-[200px] h-[200px] '>
                <img className='w-full h-full object-cover rounded-full outline-12 outline-[#3D3D3D4D]' src={step.image} alt="" />
              </div>
              <div className='p-5 text-center flex flex-col gap-3'>

                <p className='text-[21px]'>{step.title}</p>
                <p className='text-[18px]'>{step.description}</p>
              </div>
            </div>))}

        </div>
      </div>
      <div className='sm:w-[70%] w-[85%] text-center flex flex-col gap-5 rounded shadow-xl mb-5 p-5 mt-20'>

        <p className='text-[45px]'>Take Control of Your Biological Future</p>
        <p className='text-[20px]'>Book your private consultation today and begin your personalized peptide optimization journey.</p>
        <div className='flex justify-center items-center md:flex-row flex-col md:gap-10 gap-5'>
          <p className='md:w-max w-[90%] text-[20px]  border border-black px-5 rounded-md'>Schedule Your Consultation</p>
          <p className='md:w-max w-[90%] text-[20px] border border-black text-white px-5 rounded-md bg-blue-500'>Speak With a Specialist</p>
        </div>
      </div>

      <div className='w-[80%] flex flex-col justify-center items-center gap-10  mt-5 mb-3 rounded shadow p-2'>
        <div className='w-full flex flex-col justify-center items-center gap-10  '>
          <div className='w-full flex flex-col justify-center items-end gap-10  mt-20'>
            <div className='w-full p-[1px] bg-black'></div>
            <div className=' flex flex-col justify-between  gap-3'>
              <div className=' flex  items-center gap-5'>
                <i class="fa-solid fa-location-dot text-sm "></i>
                <p className='text-[14px]'>345 Faulconer Drive, Suite 4 . Charlottesville</p>
              </div>
              <div className=' flex sm:flex-row flex-col  gap-5'>
                <div className=' flex  items-center gap-5'>
                  <i class="fa-solid fa-phone text-sm "></i>
                  <p className='text-[14px]'>(123) 456-7890</p>
                </div>
                <div className=' flex  items-center gap-5'>
                  <i class="fa-solid fa-print text-sm "></i>
                  <p className='text-[14px]'>(123) 456-7890</p>
                </div>
              </div>
              <div className=' flex flex-row flex-wrap items-center gap-5'>
                <i class="fa-brands fa-facebook-square text-sm "></i>
                <i class="fa-brands fa-instagram text-sm "></i>
                <i class="fa-brands fa-linkedin-in text-sm "></i>
                <i class="fa-brands fa-youtube text-sm "></i>
                <i class="fa-brands fa-twitter text-sm "></i>
                <i class="fa-brands fa-google-plus-g text-sm "></i>
                <i class="fa-brands fa-pinterest text-sm "></i>
                <i class="fa-solid fa-wireless text-sm "></i>

              </div>
            </div>
          </div>
          <div className='w-[90%] p-[1px] bg-gray-100'></div>
          <div className='w-[90%] flex md:flex-row flex-col justify-between md:items-start items-center gap-10  py-10'>
            <div className='md:w-[70%] flex justify-between  flex-wrap gap-10'>
              <p className='text-[14px]'>About us</p>
              <p className='text-[14px]'>Contact us</p>
              <p className='text-[14px]'>Help</p>
              <p className='text-[14px]'>Privacy Policy</p>
              <p className='text-[14px]'>Disclaimer</p>
            </div>
            <p className='text-[14px]'>Copyright © 2026. inc.</p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default App
