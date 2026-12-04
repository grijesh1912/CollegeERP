// export default function Stats() {
//   const stats = [
//     { title: "Students", value: "400+" },
//     { title: "Faculty", value: "15+" },
//     { title: "Courses", value: "4" },
//     { title: "Placement", value: "95%" },
//   ];

//   return (
//     <section className="py-16 bg-slate-100">
//       <div className="container mx-auto">
//         <div className="grid md:grid-cols-4 gap-6">
//           {stats.map((item, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-lg rounded-xl p-6 text-center"
//             >
//               <h2 className="text-4xl font-bold text-blue-900">
//                 {item.value}
//               </h2>
//               <p className="mt-2">{item.title}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



import { GraduationCap, UsersRound, BookOpen, TrendingUp } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      title: "Students",
      value: "400+",
      icon: GraduationCap,
      color: "bg-[#ed8719]",
      iconColor: "text-[#ed8719]",
    },
    {
      title: "Faculty",
      value: "15+",
      icon: UsersRound,
      color: "bg-[#194f43]",
      iconColor: "text-[#194f43]",
    },
    {
      title: "Courses",
      value: "4",
      icon: BookOpen,
      color: "bg-[#ed8719]",
      iconColor: "text-[#ed8719]",
    },
    {
      title: "Placement",
      value: "95%",
      icon: TrendingUp,
      color: "bg-[#194f43]",
      iconColor: "text-[#194f43]",
    },
  ];

  return (
    <section className="py-20 bg-[#fbf8ed]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto pt-8">
          {stats.map((item, index) => {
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

                {/* Stat Card */}
                <div
                  className={`${item.color} h-[190px] rounded-t-[100px] rounded-b-md flex flex-col items-center justify-center text-white pt-10 shadow-sm`}
                >
                  <h2 className="text-4xl font-bold mb-2">
                    {item.value}
                  </h2>

                  <p className="text-base font-medium">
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

