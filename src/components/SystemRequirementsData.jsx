
const SystemRequirementsData = ({data}) => {
  return (
    <div className="bg-custom-light-blue w-150 p-4 mt-5">
        <p className="text-xl">CPU: <span className="font-medium">{data.cpu}</span></p>
        <p className="text-xl">GPU: <span className="font-medium">{data.gpu}</span></p>
        <p className="text-xl">RAM: <span className="font-medium">{data.ram}</span></p>
        <p className="text-xl">Expected Storage: <span className="font-medium">{data.expectedStorage}</span></p>
        <p className="text-xl">Operating System: <span className="font-medium">{data.storage}</span></p>
    </div>
  )
}

export default SystemRequirementsData