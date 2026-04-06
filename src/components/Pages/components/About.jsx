import React from 'react'
import { Context} from '../../../Context/Context'
import { useContext } from 'react'
// import step1 from '../../../assets/step1.svg'
// import step2 from '../../../assets/step2.svg'
// import step3 from '../../../assets/step3.svg'
const step1 = '/storage/images/step1.svg'
const step2 = '/storage/images/step2.svg'
const step3 = '/storage/images/step3.svg'

const About = () => {
  const {Uapi}=useContext(Context);
  return (
  <section className="container mx-auto bg-[var(--second-background)] my-40 py-16 px-6 font-serif">
  
  <div className="grid grid-cols-1 md:grid-cols-3 gap-20">

    {/* Card 1 */}
    <div className="flex flex-col items-center text-center space-y-6">
      <img src={Uapi + step2} alt="about us" className="w-40 h-auto" />
      <p className="text-[var(--main-color)] leading-relaxed">
        Wir sind eine engagierte Lernplattform, die Menschen dabei unterstützt,
        Deutsch einfach und effektiv zu lernen.
      </p>
    </div>

    {/* Card 2 */}
    <div className="flex flex-col items-center text-center space-y-6">
      <img src={Uapi + step1} alt="about us" className="w-50 h-auto" />
      <p className="text-[var(--main-color)] leading-relaxed">
        Unser Ziel ist es, qualitativ hochwertige Kurse, interaktive Übungen
        und praxisnahe Inhalte bereitzustellen.
      </p>
    </div>

    {/* Card 3 */}
    <div className="flex flex-col items-center text-center space-y-6">
      <img src={Uapi + step3} alt="about us" className="w-40 h-auto" />
      <p className="text-[var(--main-color)] leading-relaxed">
        Bei uns lernst du in deinem eigenen Tempo, mit Unterstützung von
        erfahrenen Lehrkräften und einer aktiven Lerncommunity.
      </p>
    </div>

  </div>

</section>

  )
}

export default About
             
