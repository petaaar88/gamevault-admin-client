import SYSTEM_REQUIREMENTS_TYPE from "../types/systemRequirementsType"
import SystemRequirementsData from "./SystemRequirementsData"
import SystemRequirementsForm from "./SystemRequirementsForm"

const SystemRequirements = ({systemRequirements}) => {
  return (
    <div className="mt-10 mb-10">
        <h2 className="text-3xl mb-7">System Requirements</h2>
        <div className="flex justify-between gap-17">
          <div>
            <h3 className="text-2xl">Minimum</h3>

            {systemRequirements?.minimum && <SystemRequirementsData data={systemRequirements.minimum}/>}
            {!systemRequirements?.minimum && <SystemRequirementsForm type={SYSTEM_REQUIREMENTS_TYPE.MINIMUM}/>}
            

          </div>
          <div>
            <h3 className="text-2xl">Recommended</h3>
            {systemRequirements?.recommended && <SystemRequirementsData data={systemRequirements.recommended}/>}
            {!systemRequirements?.recommended && <SystemRequirementsForm type={SYSTEM_REQUIREMENTS_TYPE.RECOMMENDED} />}
          </div>
        </div>
        
    </div>
  )
}

export default SystemRequirements