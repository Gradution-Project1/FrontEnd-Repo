import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";


export default function Formfield({ label, id, icon,setrafiqstate, placeholder, inputtype, element, terms, setterms, register, name, errors, setValue,setispasswordfocused,setshowpassword }) {
    
    let returnelement;
    switch (element) {
        case 'input':
            returnelement = <>
                <div>
                    <div className="label">
                        <label htmlFor={id}>{label}</label>
                    </div>
                    <div className="input relative">
                        <input {...register(name)} onFocus={()=>{
                            if(inputtype=='password'){
                                setrafiqstate&&setrafiqstate('passfocused')
                                setispasswordfocused&&setispasswordfocused(true)
                            }
                            else{
                                setrafiqstate&&setrafiqstate('emailfocused')
                                setispasswordfocused&&setispasswordfocused(false)
                            }
                        }} onBlur={(e)=>{
                            register(name).onBlur(e)
                            if(inputtype=='password'){
                                setispasswordfocused&&setispasswordfocused(false)
                                setrafiqstate&&setrafiqstate('idle')
                            }else{
                                setrafiqstate&&setrafiqstate('idle')
                            }
                        }} type={inputtype} id={id} placeholder={placeholder} className="w-full border border-[#CBD5E1] transition-all duration-200 placeholder:text-sm placeholder:text-[#47556999] focus:outline-none focus:border-[#0E2149] rounded-xl py-2 px-8" />
                        <FontAwesomeIcon className="absolute top-1/2 -translate-y-1/2 left-2 " icon={icon} />
                    </div>
                    <p className="text-red-500 text-sm">{errors[name] ? errors[name].message : ''}</p>
                </div>

            </>
            break;

        case 'checkbox':
            returnelement = <>
                <div className="flex items-center gap-2">
                    <div onClick={() => {
                        
                        setValue('terms', !terms, {
                            shouldValidate: true,
                            shouldDirty: true,
                            shouldTouch: true
                        })
                    }} className={`w-4 h-4 ${terms ? 'bg-[#0E2149] flex items-center justify-center' : 'bg-white'} rounded-full border border-[#CBD5E1]`}>
                        {terms ? <FontAwesomeIcon icon={faCheck} className="text-white text-[11px]" /> : ''}

                    </div>
                    <p className="text-xs text-[#475569]">I agree to Shater's <Link className="text-[#3D6FE8]">Terms of Service</Link> and <Link className="text-[#3D6FE8]">Privacy Policy</Link>.</p>
                </div>
                <p className="text-red-500 text-sm">{errors[name]?errors[name].message:''}</p>
            </>






    }


    return <>
        {
            returnelement
        }


    </>
}
