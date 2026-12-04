// export default function Placement() {
//   return (
//     <section className="py-20 bg-red-900 text-white">
//       <div className="container mx-auto text-center">

//         <h2 className="text-4xl font-bold">
//           Placement Highlights
//         </h2>

//         <div className="grid md:grid-cols-3 gap-8 mt-10">

//           <div>
//             <h3 className="text-4xl font-bold">
//               12 LPA
//             </h3>
//             <p>Highest Package</p>
//           </div>

//           <div>
//             <h3 className="text-4xl font-bold">
//               5.5 LPA
//             </h3>
//             <p>Average Package</p>
//           </div>

//           <div>
//             <h3 className="text-4xl font-bold">
//               50+
//             </h3>
//             <p>Recruiters</p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }




import {
  HandCoins,
  TrendingUp,
  Building2,
} from "lucide-react";

export default function Placement() {
  const highlights = [
    {
      title: "Highest Package",
      value: "12 LPA",
      icon: HandCoins,
      color: "bg-[#ed8719]",
      iconColor: "text-[#ed8719]",
    },
    {
      title: "Average Package",
      value: "5.5 LPA",
      icon: TrendingUp,
      color: "bg-[#194f43]",
      iconColor: "text-[#194f43]",
    },
    {
      title: "Recruiters",
      value: "50+",
      icon: Building2,
      color: "bg-[#ed8719]",
      iconColor: "text-[#ed8719]",
    },
  ];

  return (
    <section className="py-20 bg-[#fbf8ed]">
      <div className="container mx-auto px-4">

        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#194f43] mb-16">
          Placement Highlights
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-5xl mx-auto pt-8">

          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="relative pt-5">

                {/* Icon Circle */}
                <div className="absolute left-1/2 -top-5 -translate-x-1/2 z-10">
                  <div className="w-[76px] h-[76px] rounded-full bg-white border-2 border-current flex items-center justify-center shadow-sm">
                    <Icon
                      size={34}
                      strokeWidth={2.5}
                      className={item.iconColor}
                    />
                  </div>
                </div>

                {/* Placement Card */}
                <div
                  className={`${item.color} h-[190px] rounded-t-[100px] rounded-b-md flex flex-col items-center justify-center text-white pt-10 shadow-sm`}
                >
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">
                    {item.value}
                  </h3>

                  <p className="text-base font-medium text-center">
                    {item.title}
                  </p>
                </div>

              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

