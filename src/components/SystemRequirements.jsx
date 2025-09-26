import SystemRequirementsData from "./SystemRequirementsData"
import SystemRequirementsForm from "./SystemRequirementsForm"

const SystemRequirements = () => {
  return (
    <div className="mt-6">
        <h2 className="text-3xl mb-2">System Requirements</h2>
        <SystemRequirementsData/>
        <SystemRequirementsForm/>
    </div>
  )
}

export default SystemRequirements