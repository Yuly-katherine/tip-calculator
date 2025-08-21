import { tipOptions } from "../data/db"
import type { Dispatch, SetStateAction } from "react"

type TipPercentageFormProps = {
    setTip: Dispatch<SetStateAction<number>>,
    tip: number
}

export default function TipPercentageForm({setTip, tip}: TipPercentageFormProps) {
  return (
    <div>
      <h3 className="font-black text-2xl">Propina:</h3>
      <form>
        {tipOptions.map((tipOption)=> (
            <div key={tipOption.id}  className="flex gap-2">
                <label htmlFor={tipOption.id}>{tipOption.label}</label>
                <input
                name="tip" 
                type="radio" 
                id={tipOption.id}
                value={tipOption.value}
                onChange ={(e)=> setTip(+e.target.value)}
                checked={tipOption.value===tip}
                />
            </div>
        ))}

      </form>
    </div>
  )
}
