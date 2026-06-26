

const Loading = () => {
  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
  <div className="relative">
    <div className="w-20 h-20 border-[6px] border-blue-100 rounded-full"></div>
    <div className="absolute top-0 left-0 w-20 h-20 border-[6px] border-transparent border-t-blue-600 border-r-purple-600 rounded-full animate-spin"></div>
  </div>

  <h3 className="mt-6 text-lg font-semibold text-gray-700">
    Loading Jobs...
  </h3>
  <p className="text-sm text-gray-500">
    Please wait while we fetch opportunities
  </p>
</div>
  )
}

export default Loading
