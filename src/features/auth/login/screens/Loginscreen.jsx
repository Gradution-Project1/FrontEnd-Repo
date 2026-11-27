import Loginform from "../components/Loginform";
import Loginhero from "../components/Loginhero";


export default function Loginscreen() {
  return <>
  <section className="grid lg:grid-cols-8 ">
      <Loginhero/>
      <Loginform/>
  
    </section>
  
  </>
}
