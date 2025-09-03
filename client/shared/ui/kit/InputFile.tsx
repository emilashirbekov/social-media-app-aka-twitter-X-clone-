import { Input } from "./input";
import { Label } from "./label";


interface InputFileProps {
    label:string
}

export function InputFile({ label }: InputFileProps) {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label htmlFor="picture">{label}</Label>
      <Input id="picture" type="file" />
    </div>
  )
}
