// "use client";

// import { useState } from "react";

// export default function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <div className="bg-white shadow-lg rounded-2xl p-8 text-center w-80">
//         <h1 className="text-2xl font-bold mb-4 text-gray-800">
//           Counter App
//         </h1>

//         <p className="text-xl font-semibold text-blue-600 mb-6">
//           Counter: {count}
//         </p>

//         <div className="flex justify-center gap-4">
//           <button
//             onClick={() => setCount(count - 1)}
//             className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
//           >
//             Decrement
//           </button>

//           <button
//             onClick={() => setCount(count + 1)}
//             className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
//           >
//             Increment
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }


// Now Use Redux ToolKit 
"use client";

import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../store/store";
import { RootState } from "../store/store";

export default function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center w-80">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">
          Counter App
        </h1>

        <p className="text-xl font-semibold text-blue-600 mb-6">
          Counter: {count}
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() =>dispatch(decrement())}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Decrement
          </button>

          <button
            onClick={() => dispatch(increment())}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
}
