
import Signupform from "../components/SIgnupform";
import Signuphero from "../components/Signuphero";


export default function Signupscreen() {
  return <>
  <section className="grid lg:grid-cols-8 ">
    <Signuphero/>
    <Signupform/>

  </section>
  </>
}
