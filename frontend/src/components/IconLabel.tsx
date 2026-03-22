import { IconLabelProps } from "../types"

const IconLabel = ({icon: Icon, label}: IconLabelProps) => {

    return (
        <div className="flex justify-start items-center mb-1 gap-1">
            <Icon className="w-3 h-3 text-yellow-500"/>
            <span className="text-sm text-slate-600">{label}</span>
        </div>
    )
}

export default IconLabel;