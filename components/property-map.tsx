"use client"

interface PropertyMapProps {
  address: string
}

export default function PropertyMap({ address }: PropertyMapProps) {
  return (
    <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-600 font-medium">Interactive Map</p>
        <p className="text-gray-500 text-sm mt-1">{address}</p>
        <p className="text-gray-400 text-xs mt-2">Map integration would be implemented here</p>
      </div>
    </div>
  )
}
